# QueryObservabilityMetricsResponseBody

Summary rows and optional time series. A time series includes every bucket for the selected groups or the query fails. Results are limited to 250,000 points and 4,000,000 response bytes.

## Example Usage

```typescript
import { QueryObservabilityMetricsResponseBody } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsResponseBody = {
  summary: [
    {
      dimensions: {
        "key": "<value>",
        "key1": "<value>",
      },
      values: {
        "key": 9501.47,
      },
    },
  ],
  queryId: "<id>",
  meta: {
    outputs: {
      "key": {
        kind: "metric",
        metric: "<value>",
        aggregation: "stddev",
        unit: "joule",
        source: {
          event: "<value>",
          kind: "raw",
        },
      },
    },
    sources: [],
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                                                            | Type                                                                                                                                                                                                                                                                                             | Required                                                                                                                                                                                                                                                                                         | Description                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `series`                                                                                                                                                                                                                                                                                         | [models.Series](../models/series.md)[]                                                                                                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                                                                                                                               | Data points per group and time bucket, only for bucketed queries. In complete, fully covered buckets, gaps in `count` and `sum` use zero unless normalized to percentages. Undefined percentiles remain null. Empty buckets that are incomplete or overlap excluded intervals can contain nulls. |
| `summary`                                                                                                                                                                                                                                                                                        | [models.Summary](../models/summary.md)[]                                                                                                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                                                                                                               | Aggregated values per group over the full time range, independent of the buckets. An ungrouped count with no matches returns `summary: []`, even when `series` contains zero-filled buckets.                                                                                                     |
| `pagination`                                                                                                                                                                                                                                                                                     | [models.QueryObservabilityMetricsPagination](../models/queryobservabilitymetricspagination.md)                                                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                                                                                                                                               | Pagination for summaries without `seriesSelection`. Sorting, per-group limits and percent normalization prevent cursor paging.                                                                                                                                                                   |
| `queryId`                                                                                                                                                                                                                                                                                        | *string*                                                                                                                                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                                                                                                               | Unique identifier for this query, used for troubleshooting.                                                                                                                                                                                                                                      |
| `meta`                                                                                                                                                                                                                                                                                           | [models.QueryObservabilityMetricsMeta](../models/queryobservabilitymetricsmeta.md)                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                                                                                               | Information about the outputs, data sources and time range covered by the query.                                                                                                                                                                                                                 |