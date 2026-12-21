import { getModelPricing, providers, type Provider } from "./models/pricing.ts";

export const taskTypes = [
  "chat",
  "classification",
  "summarisation",
  "code",
  "rag",
  "agentic",
] as const;

export const qualityRequirements = ["frontier", "good-enough", "cheapest"] as const;

export type TaskType = (typeof taskTypes)[number];
export type QualityRequirement = (typeof qualityRequirements)[number];

export type ValidatedWorkload = {
  name: string;
  provider: Provider;
  modelId: string;
  requestsPerMonth: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  taskType: TaskType;
  quality: QualityRequirement;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
};

function requiredString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${label} is required.`);
  }
  return value.trim();
}

function positiveNumber(value: unknown, label: string): number {
  const number = typeof value === "number" ? value : Number(value);
  if (!["string","number"].includes(typeof value) || !Number.isSafeInteger(number) || number <= 0 || number > 1e10) {
    throw new RangeError(`${label} must be greater than zero.`);
  }
  return number;
}

function percentage(value: unknown, label: string): number {
  const number = typeof value === "number" ? value : Number(value);
  if (!["string","number"].includes(typeof value) || !String(value).trim() || !Number.isFinite(number) || number < 0 || number > 100) {
    throw new RangeError(`${label} must be between 0 and 100.`);
  }
  return number;
}

export function parseWorkload(value: unknown): ValidatedWorkload {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("Workload must be an object.");
  }

  const input = value as Record<string, unknown>;
  const provider = requiredString(input.provider, "Provider");
  if (!providers.includes(provider as Provider)) throw new TypeError("Provider is not supported.");

  const modelId = requiredString(input.modelId, "Current model");
  const model = getModelPricing(modelId);
  if (!model) throw new TypeError("Current model is not supported.");
  if (model.provider !== provider) throw new TypeError("Current model does not belong to the selected provider.");

  const taskType = requiredString(input.taskType, "Task type");
  if (!taskTypes.includes(taskType as TaskType)) throw new TypeError("Task type is not supported.");

  const quality = requiredString(input.quality, "Quality requirement");
  if (!qualityRequirements.includes(quality as QualityRequirement)) {
    throw new TypeError("Quality requirement is not supported.");
  }

  return {
    name: requiredString(input.name, "Workload name"),
    provider: provider as Provider,
    modelId,
    requestsPerMonth: positiveNumber(input.requestsPerMonth, "Requests per month"),
    averageInputTokens: positiveNumber(input.averageInputTokens, "Average input tokens"),
    averageOutputTokens: positiveNumber(input.averageOutputTokens, "Average output tokens"),
    taskType: taskType as TaskType,
    quality: quality as QualityRequirement,
    repeatedPrefixPercent: percentage(input.repeatedPrefixPercent, "Repeated prefix percentage"),
    batchEligiblePercent: percentage(input.batchEligiblePercent, "Batch eligible percentage"),
  };
}
