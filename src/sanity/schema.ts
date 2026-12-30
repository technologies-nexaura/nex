import { defineArrayMember, defineField, defineType } from "sanity";

const localizedString = defineType({
  name: "localizedString", title: "English and German", type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "de", title: "German", type: "string", validation: (rule) => rule.required() }),
  ],
});
const localizedText = defineType({
  name: "localizedText", title: "English and German", type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "de", title: "German", type: "text", validation: (rule) => rule.required() }),
  ],
});
const localizedList = defineType({
  name: "localizedList", title: "English and German lists", type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "array", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.required().min(1) }),
    defineField({ name: "de", title: "German", type: "array", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.required().min(1) }),
  ],
});
const seo = defineType({
  name: "seo", title: "SEO", type: "object",
  fields: [
    defineField({ name: "title", type: "localizedString" }),
    defineField({ name: "description", type: "localizedText" }),
  ],
});
const contentBlock = defineType({
  name: "contentBlock", title: "Content section", type: "object",
  fields: [
    defineField({ name: "heading", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "localizedText", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "heading.en", subtitle: "heading.de" } },
});
const company = defineType({
  name: "company", title: "Company / About", type: "document",
  fields: [
    defineField({ name: "title", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "introduction", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "overview", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "sections", title: "Mission, expertise and delivery sections", type: "array", of: [defineArrayMember({ type: "contentBlock" })], validation: (rule) => rule.required().min(1) }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { select: { title: "title.en" } },
});
const project = defineType({
  name: "project", title: "Portfolio project", type: "document",
  fields: [
    defineField({ name: "slug", title: "Shared English/German URL slug", type: "slug", options: { source: "title.en", maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: "classification", type: "string", options: { list: [{ title: "Concept (not client work)", value: "concept" }, { title: "Internal project", value: "internal" }, { title: "Experimental prototype", value: "prototype" }, { title: "Verified client project", value: "client" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "featured", title: "Featured project", type: "boolean", initialValue: false }),
    defineField({ name: "clientPermission", title: "Client work is verified and approved for publication", type: "boolean", initialValue: false, hidden: ({ document }) => document?.classification !== "client", validation: (rule) => rule.custom((value, context) => context.document?.classification !== "client" || value === true ? true : "Confirm approval before publishing client work.") }),
    defineField({ name: "title", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "category", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "challenge", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "solution", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "implementation", title: "Implementation or proposed approach", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "architecture", title: "Architecture overview", type: "localizedText" }),
    defineField({ name: "features", title: "Key features", type: "localizedList" }),
    defineField({ name: "applications", title: "Business applications", type: "localizedList" }),
    defineField({ name: "technologies", type: "localizedList", validation: (rule) => rule.required() }),
    defineField({ name: "outcomes", title: "Verified outcomes or concept disclaimer", type: "localizedText", validation: (rule) => rule.required() }),
    defineField({ name: "services", title: "Related services", type: "array", of: [defineArrayMember({ type: "string", options: { list: ["ai-solutions", "ai-automation", "cloud-solutions", "software-development", "media-design", "it-consulting"] } })] }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "localizedString", validation: (rule) => rule.required() })] })] }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { select: { title: "title.en", subtitle: "classification" } },
});

const serviceContent = defineType({
  name: "serviceContent", title: "Service page content", type: "object",
  fields: [
    defineField({ name: "value", title: "Introduction", type: "text", validation: (rule) => rule.required() }),
    ...["problems", "capabilities", "technologies", "useCases", "deliverables"].map((name) => defineField({ name, type: "array", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.required().min(1) })),
    defineField({ name: "process", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "benefits", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "faq", title: "Frequently asked questions", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "question", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "answer", type: "text", validation: (rule) => rule.required() }),
    ] })], validation: (rule) => rule.required().min(1) }),
  ],
});
const serviceLanding = defineType({
  name: "serviceLanding", title: "Service landing page", type: "document",
  fields: [
    defineField({ name: "serviceKey", title: "Service", type: "string", options: { list: ["ai-solutions", "ai-automation", "cloud-solutions", "software-development", "media-design", "it-consulting"] }, validation: (rule) => rule.required() }),
    defineField({ name: "en", title: "English", type: "serviceContent", validation: (rule) => rule.required() }),
    defineField({ name: "de", title: "German", type: "serviceContent", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "serviceKey" } },
});

export const schemaTypes = [localizedString, localizedText, localizedList, seo, contentBlock, company, project, serviceContent, serviceLanding];
