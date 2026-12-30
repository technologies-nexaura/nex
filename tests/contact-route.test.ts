import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ limit: vi.fn(), send: vi.fn() }));
vi.mock("@upstash/redis", () => ({ Redis: class Redis {} }));
vi.mock("@upstash/ratelimit", () => ({ Ratelimit: class Ratelimit { static slidingWindow() { return {}; } limit = mocks.limit; } }));
vi.mock("resend", () => ({ Resend: class Resend { emails = { send: mocks.send }; } }));
import { POST } from "../src/app/api/contact/route";

const valid = { name: "Jane Smith", email: "jane@example.com", country: "Germany", company: "", service: "ai-solutions", budget: "2500-5000", timeline: "flexible", message: "We need help with our knowledge base.", consent: true, consentVersion: "2026-12-30", locale: "en", token: "valid-token" };
const envKeys = ["RESEND_API_KEY", "CONTACT_EMAIL", "RESEND_FROM_EMAIL", "TURNSTILE_SECRET_KEY", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"] as const;
const oldEnv = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]));
function request(body: unknown) { return new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); }

beforeEach(() => {
  for (const key of envKeys) process.env[key] = "test";
  mocks.limit.mockReset().mockResolvedValue({ success: true });
  mocks.send.mockReset().mockResolvedValue({ data: { id: "email-id" }, error: null });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 })));
});
afterEach(() => {
  for (const key of envKeys) {
    if (oldEnv[key] === undefined) delete process.env[key];
    else process.env[key] = oldEnv[key];
  }
  vi.unstubAllGlobals();
});

describe("contact endpoint", () => {
  it("fails closed when services are not configured", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;
    expect((await POST(request(valid))).status).toBe(503);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("rejects invalid submissions and rate-limited requests", async () => {
    expect((await POST(request({ ...valid, consent: false }))).status).toBe(400);
    expect((await POST(request({ ...valid, consentVersion: "outdated" }))).status).toBe(400);
    mocks.limit.mockResolvedValue({ success: false });
    expect((await POST(request(valid))).status).toBe(429);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("rejects a failed Turnstile verification", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }), { status: 200 })));
    expect((await POST(request(valid))).status).toBe(400);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("sends a notification and a localized acknowledgement", async () => {
    const response = await POST(request({ ...valid, locale: "de" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, acknowledged: true });
    expect(mocks.send).toHaveBeenCalledTimes(2);
    expect(mocks.send.mock.calls[0][0].text).toContain("Timeline: flexible");
    expect(mocks.send.mock.calls[0][0].text).toContain("Consent wording version: 2026-12-30");
    expect(mocks.send.mock.calls[0][0].text).toContain("Ich bin damit einverstanden");
    expect(mocks.send.mock.calls[0][0].text).toMatch(/Consent recorded at: \d{4}-\d\d-\d\dT/);
    expect(mocks.send.mock.calls[1][0].to).toBe(valid.email);
    expect(mocks.send.mock.calls[1][0].subject).toContain("Ihre Anfrage");
  });
  it("rejects a missing or invalid timeline", async () => {
    expect((await POST(request({ ...valid, timeline: "" }))).status).toBe(400);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("does not claim the enquiry failed when only the acknowledgement fails", async () => {
    mocks.send.mockResolvedValueOnce({ data: { id: "email-id" }, error: null }).mockResolvedValueOnce({ error: { message: "failure" } });
    const response = await POST(request(valid));
    expect(await response.json()).toEqual({ success: true, acknowledged: false });
  });
  it("reports notification failure without attempting an acknowledgement", async () => {
    mocks.send.mockResolvedValueOnce({ error: { message: "provider rejected notification" } });
    const response = await POST(request(valid));
    expect(response.status).toBe(502);
    expect(await response.json()).toMatchObject({ code: "DELIVERY_UNCONFIRMED" });
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
  it("does not claim success without a provider acceptance id", async () => {
    mocks.send.mockResolvedValueOnce({ data: null, error: null });
    const response = await POST(request(valid));
    expect(response.status).toBe(502);
    expect(await response.json()).toMatchObject({ code: "DELIVERY_UNCONFIRMED" });
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
  it("distinguishes a protection outage from missing configuration", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 503 })));
    const response = await POST(request(valid));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "Verification unavailable." });
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("fails closed when the limiter is unavailable", async () => {
    mocks.limit.mockRejectedValue(new Error("unavailable"));
    expect((await POST(request(valid))).status).toBe(503);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("does not log provider errors that might contain personal data", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      mocks.send.mockRejectedValueOnce(new Error(`provider rejected ${valid.email}`));
      expect((await POST(request(valid))).status).toBe(502);
      expect(JSON.stringify(log.mock.calls)).not.toContain(valid.email);
    } finally {
      log.mockRestore();
    }
  });
  it("rejects malformed or oversized submissions before sending", async () => {
    const malformed = new Request("http://localhost/api/contact", { method: "POST", body: "{" });
    expect((await POST(malformed)).status).toBe(400);
    expect((await POST(request({ ...valid, message: "x".repeat(17_000) }))).status).toBe(413);
    expect(mocks.send).not.toHaveBeenCalled();
  });
});
