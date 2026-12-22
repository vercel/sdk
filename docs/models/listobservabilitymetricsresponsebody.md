# ListObservabilityMetricsResponseBody

A page of metric descriptors.

## Example Usage

```typescript
import { ListObservabilityMetricsResponseBody } from "@vercel/sdk/models/listobservabilitymetricsop.js";

let value: ListObservabilityMetricsResponseBody = {
  metrics: [],
  pagination: {
    hasMore: false,
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `metrics`                                                                                    | [models.ListObservabilityMetricsMetrics](../models/listobservabilitymetricsmetrics.md)[]     | :heavy_check_mark:                                                                           | Metrics matching the filters on this page.                                                   |
| `pagination`                                                                                 | [models.ListObservabilityMetricsPagination](../models/listobservabilitymetricspagination.md) | :heavy_check_mark:                                                                           | Pagination details for this page of results.                                                 |