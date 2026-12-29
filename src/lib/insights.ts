import { createClient } from "@sanity/client";
import { z } from "zod";

const insightSchema = z.object({
  category: z.string(),
  title: z.string(),
  description: z.string(),
});

export type Insight = z.infer<typeof insightSchema>;

const defaults: Insight[] = [
  { category: "AI & INNOVATION  /  PERSPECTIVE", title: "Making AI useful, not just interesting.", description: "Start with the problem. Build intelligence around the people it's meant to help." },
  { category: "DIGITAL EXPERIENCE  /  PERSPECTIVE", title: "Why great digital experiences feel effortless.", description: "The best technology makes complexity disappear and puts people first." },
  { category: "CLOUD & TECHNOLOGY  /  PERSPECTIVE", title: "Build for today. Be ready for tomorrow.", description: "A thoughtful foundation gives ambitious businesses room to grow." },
];

export async function getInsights(): Promise<Insight[]> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!projectId || !dataset) return defaults;

  try {
    const client = createClient({ projectId, dataset, apiVersion: "2025-03-01", useCdn: true });
    const result = await client.fetch('*[_type == "insight"] | order(_createdAt desc)[0...3]{category, title, description}');
    const parsed = z.array(insightSchema).safeParse(result);
    if (!parsed.success || parsed.data.length === 0) {
      console.error("Sanity insights are empty or do not match the expected schema.");
      return defaults;
    }
    return parsed.data;
  } catch (error) {
    console.error("Failed to load Sanity insights:", error);
    return defaults;
  }
}
