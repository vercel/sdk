# QueryObservabilityMetricsResponse

## Example Usage

```typescript
import { QueryObservabilityMetricsResponse } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
  },
  result: {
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
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `headers`                                                                                          | Record<string, *string*[]>                                                                         | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `result`                                                                                           | [models.QueryObservabilityMetricsResponseBody](../models/queryobservabilitymetricsresponsebody.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |