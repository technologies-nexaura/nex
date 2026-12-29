import type { ContactValues } from "./contact";
import type { Locale } from "./content";

export const leadStages = ["new", "contacted", "qualified", "proposal_sent", "won", "lost"] as const;
export type LeadStage = (typeof leadStages)[number];

export type Lead = Omit<ContactValues, "consent"> & {
  locale: Locale;
  stage: LeadStage;
  consentRecordedAt: string;
};

export interface LeadSink {
  create(lead: Lead): Promise<{ externalId: string }>;
}
