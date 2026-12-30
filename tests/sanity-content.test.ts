import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ fetch: vi.fn() }));
vi.mock("@sanity/client", () => ({ createClient: () => ({ fetch: mocks.fetch }) }));
import { getCompany, getProjects, getServiceLanding } from "../src/lib/sanity-content";

const originalId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const originalDataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const text = { en: "English text", de: "Deutscher Text" };
const project = {
  slug: "example-project", classification: "concept", title: text, category: text,
  description: text, challenge: text, solution: text, implementation: text,
  technologies: { en: ["TypeScript"], de: ["TypeScript"] }, outcomes: text,
  services: ["ai-solutions"], images: [],
};
beforeEach(() => {
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test";
  process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
  mocks.fetch.mockReset();
});
afterEach(() => {
  if (originalId === undefined) delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID; else process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = originalId;
  if (originalDataset === undefined) delete process.env.NEXT_PUBLIC_SANITY_DATASET; else process.env.NEXT_PUBLIC_SANITY_DATASET = originalDataset;
});

describe("Sanity published content", () => {
  it("uses the local concept when no CMS is configured", async () => {
    delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    delete process.env.NEXT_PUBLIC_SANITY_DATASET;
    expect((await getProjects())[0].slug).toBe("knowledge-assistant");
  });
  it("maps bilingual project content and blocks unapproved client projects", async () => {
    mocks.fetch.mockResolvedValue([{ ...project, architecture: text, features: { en: ["Feature"], de: ["Funktion"] }, applications: { en: ["Application"], de: ["Anwendung"] } }, { ...project, slug: "client", classification: "client", clientPermission: false }]);
    const result = await getProjects();
    expect(result).toHaveLength(1);
    expect(result[0].content.de.implementation).toBe("Deutscher Text");
    expect(result[0].content.de.architecture).toBe("Deutscher Text");
    expect(result[0].content.de.features).toEqual(["Funktion"]);
  });
  it("surfaces malformed published content rather than displaying incorrect data", async () => {
    mocks.fetch.mockResolvedValue([{ ...project, title: { en: "Only English" } }]);
    await expect(getProjects()).rejects.toThrow();
  });
  it("reads a valid bilingual company document", async () => {
    mocks.fetch.mockResolvedValue({ title: text, introduction: text, overview: text, sections: [{ heading: text, body: text }] });
    expect((await getCompany())?.title.de).toBe("Deutscher Text");
  });
  it("uses a localized published service document and falls back when absent", async () => {
    mocks.fetch.mockResolvedValueOnce(null);
    expect((await getServiceLanding("ai-solutions")).en.deliverables.length).toBeGreaterThan(0);
    const detail = { value: "Intro", problems: ["Problem"], capabilities: ["Capability"], technologies: ["Technology"], useCases: ["Example"], deliverables: ["Deliverable"], process: "Process", benefits: "Benefit", faq: [{ question: "Question", answer: "Answer" }] };
    mocks.fetch.mockResolvedValueOnce({ en: detail, de: { ...detail, value: "Einleitung" } });
    expect((await getServiceLanding("ai-solutions")).de.value).toBe("Einleitung");
    mocks.fetch.mockResolvedValueOnce({ en: detail });
    await expect(getServiceLanding("ai-solutions")).rejects.toThrow();
  });
});
