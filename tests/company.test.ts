import { afterEach, describe, expect, it, vi } from "vitest";
import { companyInfo } from "../src/lib/company";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("company configuration", () => {
  it("returns verified contact information when configured", () => {
    vi.stubEnv("NEXT_PUBLIC_BUSINESS_EMAIL", "contact@example.com");
    vi.stubEnv("BUSINESS_PHONE", "+49 123 456");
    vi.stubEnv("BUSINESS_LINKEDIN_URL", "https://www.linkedin.com/company/example");
    expect(companyInfo()).toMatchObject({ email: "contact@example.com", phone: "+49 123 456", linkedIn: "https://www.linkedin.com/company/example" });
  });

  it("omits invalid public data and reports its configuration name", () => {
    vi.stubEnv("NEXT_PUBLIC_BUSINESS_EMAIL", "invalid");
    vi.stubEnv("BUSINESS_GITHUB_URL", "javascript:alert(1)");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(companyInfo()).toMatchObject({ email: undefined, github: undefined });
    expect(log).toHaveBeenCalledWith("Invalid company configuration: BUSINESS_GITHUB_URL");
  });
});
