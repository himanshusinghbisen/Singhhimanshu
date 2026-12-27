import { getAllPosts, type BlogPost } from "@/lib/posts";

export type WritingSectionId = "healthcare" | "data-science";

const healthcareSlugs = new Set([
  "healthcare-payer-business-architecture",
  "healthcare-payer-data-model-entity-relationships",
  "healthcare-eligibility-and-enrollment-workflows",
  "healthcare-claims-intake-and-adjudication",
  "healthcare-benefit-calculation-and-accumulators",
  "healthcare-payment-remittance-and-adjustments",
  "beyond-pay-and-chase-payment-integrity-engine",
  "payment-integrity-architecture-notes",
  "ssis-to-glue-claims-pipelines",
  "togaf-in-payer-engineering",
]);

export const writingSections = [
  {
    id: "healthcare" as const,
    path: "/writing/healthcare-architecture",
    title: "Healthcare Systems Architecture",
    description:
      "Payer business architecture, claims platforms, payment integrity, and the integrations behind healthcare operations.",
    topics: [
      "Payer business architecture",
      "Coverage program data models",
      "Eligibility and enrollment workflows",
      "Medicare, Medicaid, Marketplace, and dual eligibility",
      "Payer data models",
      "Claims intake and adjudication",
      "Benefit calculation and accumulators",
      "Payment, remittance, and adjustments",
      "Payment integrity",
      "Healthcare integrations",
    ],
  },
  {
    id: "data-science" as const,
    path: "/writing/data-science",
    title: "Data Science & Engineering",
    description:
      "The data science lifecycle, data collection, machine learning, and the engineering that makes a dataset usable.",
    topics: [
      "Data science lifecycle",
      "Data collection",
      "Feature engineering",
      "Machine learning",
      "Model deployment",
      "Monitoring and drift",
      "Data engineering",
    ],
  },
];

export function sectionForPost(post: Pick<BlogPost, "slug">) {
  const id: WritingSectionId = healthcareSlugs.has(post.slug)
    ? "healthcare"
    : "data-science";
  const section = writingSections.find((item) => item.id === id);
  if (!section) throw new Error(`Missing writing section ${id}`);
  return section;
}

const seriesOrder: Record<WritingSectionId, string[]> = {
  healthcare: [
    "healthcare-payer-business-architecture",
    "healthcare-payer-data-model-entity-relationships",
    "healthcare-eligibility-and-enrollment-workflows",
    "healthcare-claims-intake-and-adjudication",
    "healthcare-benefit-calculation-and-accumulators",
    "healthcare-payment-remittance-and-adjustments",
  ],
  "data-science": [
    "problem-framing-before-the-model",
    "data-collection-and-ingestion",
    "data-understanding-and-preparation",
    "feature-engineering-for-analysis-and-models",
    "exploratory-data-analysis",
    "data-mining-and-pattern-discovery",
    "modeling-baselines-and-validation",
    "visualization-and-data-storytelling",
    "model-deployment-and-scoring",
    "model-monitoring-drift-and-feedback",
  ],
};

export function postsInSection(id: WritingSectionId) {
  const posts = getAllPosts().filter((post) => sectionForPost(post).id === id);
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const series = seriesOrder[id]
    .map((slug) => bySlug.get(slug))
    .filter((post): post is BlogPost => Boolean(post));
  const seriesSlugs = new Set(seriesOrder[id]);
  const rest = posts.filter((post) => !seriesSlugs.has(post.slug));
  return [...series, ...rest];
}
