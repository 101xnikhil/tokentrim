import assert from "node:assert/strict";
import test from "node:test";

import { buildOptimizationPlan } from "./routing.ts";
import { parseWorkload } from "./workload-schema.ts";

const validInput = {
  name: "Support assistant",
  provider: "OpenAI",
  modelId: "gpt-6.3-astra",
  requestsPerMonth: "40000",
  averageInputTokens: "2000",
  averageOutputTokens: "500",
  taskType: "chat",
  quality: "good-enough",
  repeatedPrefixPercent: "60",
  batchEligiblePercent: "20",
};

test("accepts and normalizes a complete structured workload", () => {
  const workload = parseWorkload(validInput);

  assert.equal(workload.requestsPerMonth, 40_000);
  assert.equal(workload.repeatedPrefixPercent, 60);
  assert.equal(workload.modelId, "gpt-6.3-astra");
});

test("rejects malformed structured workload output", () => {
  assert.throws(
    () => parseWorkload({ ...validInput, provider: "Imaginary AI" }),
    /Provider is not supported/,
  );
  assert.throws(
    () => parseWorkload({ ...validInput, repeatedPrefixPercent: 140 }),
    /between 0 and 100/,
  );
});

test("routes good-enough chat from flagship to the same-provider mid-tier", () => {
  const plan = buildOptimizationPlan(parseWorkload(validInput));

  assert.equal(plan.recommendedModelId, "gpt-6.2-sol");
  assert.ok(plan.routingSavings > 0);
  assert.ok(plan.optimizedCost < plan.currentCost);
});

test("does not downgrade a workload that requires frontier quality", () => {
  const plan = buildOptimizationPlan(parseWorkload({ ...validInput, quality: "frontier" }));

  assert.equal(plan.recommendedModelId, "gpt-6.3-astra");
  assert.equal(plan.routingSavings, 0);
});
