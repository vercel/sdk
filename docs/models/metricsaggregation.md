# MetricsAggregation

Calculation applied to the matching observations. Supported aggregations depend on the metric. For built-in `vercel.*.count` metrics, use `count`, not `sum` (`count` returns the total). For `*_count` and numeric measure metrics, `count` counts rows and `sum` sums values.

## Example Usage

```typescript
import { MetricsAggregation } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: MetricsAggregation = "max";
```

## Values

```typescript
"count" | "sum" | "avg" | "min" | "max" | "p50" | "p75" | "p90" | "p95" | "p99" | "stddev"
```