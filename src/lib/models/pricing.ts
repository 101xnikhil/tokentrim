export const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Together AI",
] as const;

export type Provider = (typeof providers)[number];
export type CatalogueTier = "flagship" | "mid-tier" | "small";

export type ModelPricing = {
  id: string;
  displayName: string;
  provider: Provider;
  tier: CatalogueTier;
  inputPerMillion: number;
  outputPerMillion: number;
  cachedInputPerMillion?: number;
  batchDiscountRate?: number;
  pricingUrl: string;
  verifiedAt: string;
  notes?: string;
};

const verifiedAt = "2026-12-18";

export const modelCatalog: readonly ModelPricing[] = [
  {
    id: "gpt-6.3-astra",
    displayName: "GPT-6.3 Astra",
    provider: "OpenAI",
    tier: "flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.4,
    batchDiscountRate: 0.5,
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt,
  },
  {
    id: "gpt-6.2-sol",
    displayName: "GPT-6.2 Sol",
    provider: "OpenAI",
    tier: "mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    batchDiscountRate: 0.5,
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt,
  },
  {
    id: "gpt-6-luna",
    displayName: "GPT-6 Luna",
    provider: "OpenAI",
    tier: "small",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    batchDiscountRate: 0.5,
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt,
  },
  {
    id: "claude-fable-5.2",
    displayName: "Claude Fable 5.2",
    provider: "Anthropic",
    tier: "flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.2,
    pricingUrl: "https://claude.com/pricing",
    verifiedAt,
    notes: "Cached input uses the cache-read price; cache-write fees are not estimated yet.",
  },
  {
    id: "claude-sonnet-5.5",
    displayName: "Claude Sonnet 5.5",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    pricingUrl: "https://claude.com/pricing",
    verifiedAt,
    notes: "Cached input uses the cache-read price; cache-write fees are not estimated yet.",
  },
  {
    id: "claude-haiku-5.5",
    displayName: "Claude Haiku 5.5",
    provider: "Anthropic",
    tier: "small",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    pricingUrl: "https://claude.com/pricing",
    verifiedAt,
    notes: "Rates shown are for prompts up to 100k tokens.",
  },
  {
    id: "gemini-4-carbon",
    displayName: "Gemini 4 Carbon",
    provider: "Google Gemini",
    tier: "flagship",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.2,
    batchDiscountRate: 0.5,
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt,
  },
  {
    id: "gemini-4-neon",
    displayName: "Gemini 4 Neon",
    provider: "Google Gemini",
    tier: "mid-tier",
    inputPerMillion: 3,
    outputPerMillion: 15,
    cachedInputPerMillion: 0.15,
    batchDiscountRate: 0.5,
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt,
  },
  {
    id: "gemini-4-hydrogen",
    displayName: "Gemini 4 Hydrogen",
    provider: "Google Gemini",
    tier: "small",
    inputPerMillion: 1.5,
    outputPerMillion: 7.5,
    cachedInputPerMillion: 0.075,
    batchDiscountRate: 0.5,
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt,
  },
  {
    id: "mistral-large-4",
    displayName: "Mistral Large 4",
    provider: "Mistral",
    tier: "flagship",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cachedInputPerMillion: 0.07,
    batchDiscountRate: 0.5,
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt,
  },
  {
    id: "mistral-small-4",
    displayName: "Mistral Small 4",
    provider: "Mistral",
    tier: "mid-tier",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    batchDiscountRate: 0.5,
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt,
  },
  {
    id: "ministral-3-3b",
    displayName: "Ministral 3 3B",
    provider: "Mistral",
    tier: "small",
    inputPerMillion: 0.1,
    outputPerMillion: 0.1,
    cachedInputPerMillion: 0.01,
    batchDiscountRate: 0.5,
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt,
  },
  {
    id: "deepseek-v4-pro",
    displayName: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    tier: "flagship",
    inputPerMillion: 1.32,
    outputPerMillion: 3.96,
    cachedInputPerMillion: 0.044,
    pricingUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    verifiedAt,
    notes: "Uses peak-time pricing so estimates remain conservative.",
  },
  {
    id: "deepseek-flash",
    displayName: "DeepSeek Flash",
    provider: "DeepSeek",
    tier: "small",
    inputPerMillion: 0.3,
    outputPerMillion: 1.2,
    cachedInputPerMillion: 0.006,
    pricingUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    verifiedAt,
    notes: "Uses peak-time pricing; DeepSeek currently lists two general API endpoints.",
  },
  {
    id: "muse-spark-open",
    displayName: "Muse Spark Open 816B A42B",
    provider: "Together AI",
    tier: "flagship",
    inputPerMillion: 1.25,
    outputPerMillion: 4.25,
    cachedInputPerMillion: 0.15,
    pricingUrl: "https://www.together.ai/pricing",
    verifiedAt,
  },
  {
    id: "qwen3.8-flash",
    displayName: "Qwen 3.8 Flash",
    provider: "Together AI",
    tier: "mid-tier",
    inputPerMillion: 0.15,
    outputPerMillion: 0.47,
    pricingUrl: "https://www.together.ai/pricing",
    verifiedAt,
  },
  {
    id: "minimax-m3.1-flash",
    displayName: "MiniMax M3.1 Flash",
    provider: "Together AI",
    tier: "small",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    pricingUrl: "https://www.together.ai/pricing",
    verifiedAt,
  },
];

export function getModelPricing(modelId: string): ModelPricing | undefined {
  return modelCatalog.find((model) => model.id === modelId);
}

export function getModelsForProvider(provider: Provider): readonly ModelPricing[] {
  return modelCatalog.filter((model) => model.provider === provider);
}
