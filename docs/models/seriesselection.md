# SeriesSelection

Selects the top or bottom groups over the full range, not per bucket. Requires one event and a shared `groupBy`. Incompatible with row limits, `orderBy` and `cursor`.

## Example Usage

```typescript
import { SeriesSelection } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: SeriesSelection = {
  limit: 7147.98,
  rankBy: [
    {
      metric: "<value>",
      direction: "asc",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                       | Type                                                                                                                                                        | Required                                                                                                                                                    | Description                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`                                                                                                                                                     | *number*                                                                                                                                                    | :heavy_check_mark:                                                                                                                                          | Maximum number of selected groups, excluding the optional remainder.                                                                                        |
| `mode`                                                                                                                                                      | [models.QueryObservabilityMetricsMode](../models/queryobservabilitymetricsmode.md)                                                                          | :heavy_minus_sign:                                                                                                                                          | How groups are selected. Exact ranking is the default. Approximate ranking uses less memory but may select different groups and cannot include a remainder. |
| `remainder`                                                                                                                                                 | [models.Remainder](../models/remainder.md)                                                                                                                  | :heavy_minus_sign:                                                                                                                                          | Combines unselected groups into one additional group marked `isRemainder`. Required for selection without a bucket.                                         |
| `rankBy`                                                                                                                                                    | [models.RankBy](../models/rankby.md)[]                                                                                                                      | :heavy_check_mark:                                                                                                                                          | Ranking criteria in priority order. Each metric alias can appear only once.                                                                                 |