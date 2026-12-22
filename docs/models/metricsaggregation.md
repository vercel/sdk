# MetricsAggregation

Calculation applied to the matching observations. Supported aggregations depend on the metric. `count` counts rows rather than summing values.

## Example Usage

```typescript
import { MetricsAggregation } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: MetricsAggregation = "max";
```

## Values

```typescript
"count" | "sum" | "avg" | "min" | "max" | "p50" | "p75" | "p90" | "p95" | "p99" | "stddev"
```