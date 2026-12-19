import { calculateWorkloadCost, type CostBreakdown } from "./cost-engine.ts";
import {
  getModelPricing,
  getModelsForProvider,
  type CatalogueTier,
} from "./models/pricing.ts";
import type { QualityRequirement, TaskType, ValidatedWorkload } from "./workload-schema.ts";

export type OptimizationPlan = {
  workloadName: string;
  currentModelId: string;
  recommendedModelId: string;
  currentModelName: string;
  recommendedModelName: string;
  reason: string;
  currentCost: number;
  routingSavings: number;
  cachingSavings: number;
  batchSavings: number;
  commitmentSavings: number;
  optimizedCost: number;
  monthlySavings: number;
  annualSavings: number;
};

function targetTier(taskType: TaskType, quality: QualityRequirement): CatalogueTier | null {
  if (quality === "frontier") return null;
  if (quality === "good-enough") {
    if (taskType === "classification" || taskType === "summarisation") return "small";
    if (taskType === "agentic") return "flagship";
    return "mid-tier";
  }
  if (taskType === "code" || taskType === "agentic") return "mid-tier";
  return "small";
}

function usageFor(modelId: string, workload: ValidatedWorkload) {
  return {
    modelId,
    requestsPerMonth: workload.requestsPerMonth,
    averageInputTokens: workload.averageInputTokens,
    averageOutputTokens: workload.averageOutputTokens,
    repeatedPrefixPercent: workload.repeatedPrefixPercent,
    batchEligiblePercent: workload.batchEligiblePercent,
  };
}

function chooseRoutedCost(workload: ValidatedWorkload): {
  modelId: string;
  cost: CostBreakdown;
  reason: string;
} {
  const currentCost = calculateWorkloadCost(usageFor(workload.modelId, workload));
  const tier = targetTier(workload.taskType, workload.quality);

  if (!tier) {
    return {
      modelId: workload.modelId,
      cost: currentCost,
      reason: "Frontier quality was requested, so TokenTrim keeps the current model.",
    };
  }

  const candidate = getModelsForProvider(workload.provider).find((model) => model.tier === tier);
  if (!candidate || candidate.id === workload.modelId) {
    return {
      modelId: workload.modelId,
      cost: currentCost,
      reason: candidate
        ? `The current model already matches the ${tier} policy for this workload.`
        : `No verified ${tier} model is available for this provider, so the current model is retained.`,
    };
  }

  const candidateCost = calculateWorkloadCost(usageFor(candidate.id, workload));
  if (candidateCost.currentCost >= currentCost.currentCost) {
    return {
      modelId: workload.modelId,
      cost: currentCost,
      reason: "The policy candidate would not reduce the bill, so the current model is retained.",
    };
  }

  return {
    modelId: candidate.id,
    cost: candidateCost,
    reason: `${workload.quality} quality for ${workload.taskType} allows a ${tier} model from the same provider. Validate quality on a representative evaluation set before switching.`,
  };
}

export function buildOptimizationPlan(workload: ValidatedWorkload): OptimizationPlan {
  const currentModel = getModelPricing(workload.modelId);
  if (!currentModel) throw new Error(`Unknown model: ${workload.modelId}`);

  const current = calculateWorkloadCost(usageFor(workload.modelId, workload));
  const routed = chooseRoutedCost(workload);
  const recommendedModel = getModelPricing(routed.modelId);
  if (!recommendedModel) throw new Error(`Unknown model: ${routed.modelId}`);

  const routingSavings = current.currentCost - routed.cost.currentCost;
  const monthlySavings = current.currentCost - routed.cost.optimizedCost;

  return {
    workloadName: workload.name,
    currentModelId: currentModel.id,
    recommendedModelId: recommendedModel.id,
    currentModelName: currentModel.displayName,
    recommendedModelName: recommendedModel.displayName,
    reason: routed.reason,
    currentCost: current.currentCost,
    routingSavings,
    cachingSavings: routed.cost.cachingSavings,
    batchSavings: routed.cost.batchSavings,
    commitmentSavings: routed.cost.commitmentSavings,
    optimizedCost: routed.cost.optimizedCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}
