# QueryObservabilityMetricsMode

How groups are selected. Exact ranking is the default. Approximate ranking uses less memory but may select different groups and cannot include a remainder.

## Example Usage

```typescript
import { QueryObservabilityMetricsMode } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsMode = "approximate";
```

## Values

```typescript
"exact" | "approximate"
```