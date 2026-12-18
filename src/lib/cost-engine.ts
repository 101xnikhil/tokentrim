import { getModelPricing } from "./models/pricing.ts";

export const METERLINE_COMMITMENT_DISCOUNT = 0.2;

export type WorkloadUsage = {
  modelId: string;
  requestsPerMonth: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
};

export type CostBreakdown = {
  monthlyInputTokens: number;
  monthlyOutputTokens: number;
  currentCost: number;
  cachingSavings: number;
  batchSavings: number;
  costBeforeCommitment: number;
  commitmentSavings: number;
  optimizedCost: number;
  monthlySavings: number;
  annualSavings: number;
};

function assertNonNegativeFinite(label: string, value: number) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative finite number.`);
  }
}

function assertPercent(label: string, value: number) {
  assertNonNegativeFinite(label, value);
  if (value > 100) throw new RangeError(`${label} must be between 0 and 100.`);
}

export function calculateWorkloadCost(workload: WorkloadUsage): CostBreakdown {
  const pricing = getModelPricing(workload.modelId);
  if (!pricing) throw new Error(`Unknown model: ${workload.modelId}`);

  assertNonNegativeFinite("requestsPerMonth", workload.requestsPerMonth);
  assertNonNegativeFinite("averageInputTokens", workload.averageInputTokens);
  assertNonNegativeFinite("averageOutputTokens", workload.averageOutputTokens);
  assertPercent("repeatedPrefixPercent", workload.repeatedPrefixPercent);
  assertPercent("batchEligiblePercent", workload.batchEligiblePercent);

  const monthlyInputTokens = workload.requestsPerMonth * workload.averageInputTokens;
  const monthlyOutputTokens = workload.requestsPerMonth * workload.averageOutputTokens;
  const inputCost = (monthlyInputTokens / 1_000_000) * pricing.inputPerMillion;
  const outputCost = (monthlyOutputTokens / 1_000_000) * pricing.outputPerMillion;
  const currentCost = inputCost + outputCost;

  const cacheableInputTokens = monthlyInputTokens * (workload.repeatedPrefixPercent / 100);
  const cachedInputRate = pricing.cachedInputPerMillion ?? pricing.inputPerMillion;
  const cachingSavings =
    (cacheableInputTokens / 1_000_000) * Math.max(0, pricing.inputPerMillion - cachedInputRate);
  const costAfterCaching = currentCost - cachingSavings;

  // Batch is calculated on the remaining bill, not the original bill. This
  // makes cached and batched savings mutually exclusive instead of counting
  // the same dollars twice.
  const batchDiscountRate = pricing.batchDiscountRate ?? 0;
  const batchSavings = costAfterCaching * (workload.batchEligiblePercent / 100) * batchDiscountRate;
  const costBeforeCommitment = costAfterCaching - batchSavings;

  const commitmentSavings = costBeforeCommitment * METERLINE_COMMITMENT_DISCOUNT;
  const optimizedCost = costBeforeCommitment - commitmentSavings;
  const monthlySavings = currentCost - optimizedCost;

  return {
    monthlyInputTokens,
    monthlyOutputTokens,
    currentCost,
    cachingSavings,
    batchSavings,
    costBeforeCommitment,
    commitmentSavings,
    optimizedCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}
