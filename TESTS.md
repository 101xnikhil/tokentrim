# Tests

Run the test suite with:

```bash
npm test
```

## Cost-engine and validation coverage

1. Monthly input/output token volume and current cost.
2. Prompt caching applies only to repeated input tokens.
3. A missing cache rate does not create fictional savings.
4. Batch pricing applies only to the eligible workload share.
5. Batch savings use the post-cache bill, preventing double counting.
6. Meterline's flat 20% commitment saving is applied last.
7. Unknown models and invalid percentages are rejected.
8. Complete structured workload input is normalized into typed values.
9. Unsupported providers and out-of-range structured output are rejected.
10. Good-enough chat is routed from flagship to the same-provider mid-tier.
11. Frontier-quality workloads are never downgraded.

All money calculations retain full precision inside the engine. The presentation layer will round only when formatting a result for display.
