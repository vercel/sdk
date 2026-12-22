# MetricsNormalize

Expresses each group as a percentage of the total, separately for each time bucket. Available for count or sum without `per`.

## Example Usage

```typescript
import { MetricsNormalize } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: MetricsNormalize = "percent";
```

## Values

```typescript
"percent"
```