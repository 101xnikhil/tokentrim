import assert from "node:assert/strict";
import test from "node:test";

import { calculateWorkloadCost } from "./cost-engine.ts";

const baseWorkload = {
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 1_000,
  averageInputTokens: 1_000,
  averageOutputTokens: 200,
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
};

function closeTo(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 0.000_001, `Expected ${actual} to equal ${expected}`);
}

test("calculates monthly token volume and the current bill", () => {
  const result = calculateWorkloadCost(baseWorkload);

  assert.equal(result.monthlyInputTokens, 1_000_000);
  assert.equal(result.monthlyOutputTokens, 200_000);
  closeTo(result.currentCost, 4);
});

test("applies prompt caching only to the repeated input prefix", () => {
  const result = calculateWorkloadCost({ ...baseWorkload, repeatedPrefixPercent: 50 });

  closeTo(result.cachingSavings, 0.95);
});

test("does not invent caching savings for a model without a cached rate", () => {
  const result = calculateWorkloadCost({
    ...baseWorkload,
    modelId: "qwen3.8-flash",
    repeatedPrefixPercent: 100,
  });

  closeTo(result.cachingSavings, 0);
});

test("applies batch pricing only to the eligible share", () => {
  const result = calculateWorkloadCost({ ...baseWorkload, batchEligiblePercent: 40 });

  closeTo(result.batchSavings, 0.8);
});

test("prevents double counting by batching the post-cache bill", () => {
  const result = calculateWorkloadCost({
    ...baseWorkload,
    repeatedPrefixPercent: 50,
    batchEligiblePercent: 40,
  });

  closeTo(result.currentCost, 4);
  closeTo(result.cachingSavings, 0.95);
  closeTo(result.batchSavings, 0.61);
  closeTo(result.costBeforeCommitment, 2.44);
});

test("applies the 20 percent commitment discount last", () => {
  const result = calculateWorkloadCost({
    ...baseWorkload,
    repeatedPrefixPercent: 50,
    batchEligiblePercent: 40,
  });

  closeTo(result.commitmentSavings, 0.488);
  closeTo(result.optimizedCost, 1.952);
  closeTo(result.monthlySavings, 2.048);
  closeTo(result.annualSavings, 24.576);
});

test("rejects invalid percentages and unknown models", () => {
  assert.throws(
    () => calculateWorkloadCost({ ...baseWorkload, repeatedPrefixPercent: 101 }),
    /between 0 and 100/,
  );
  assert.throws(
    () => calculateWorkloadCost({ ...baseWorkload, modelId: "not-a-real-model" }),
    /Unknown model/,
  );
});
