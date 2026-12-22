# ListObservabilityMetricsResponse

## Example Usage

```typescript
import { ListObservabilityMetricsResponse } from "@vercel/sdk/models/listobservabilitymetricsop.js";

let value: ListObservabilityMetricsResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
    "key1": [
      "<value 1>",
    ],
  },
  result: {
    metrics: [],
    pagination: {
      hasMore: false,
      nextCursor: "<value>",
    },
  },
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `headers`                                                                                        | Record<string, *string*[]>                                                                       | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `result`                                                                                         | [models.ListObservabilityMetricsResponseBody](../models/listobservabilitymetricsresponsebody.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |