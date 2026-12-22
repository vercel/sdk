# ListObservabilityMetricAttributesResponse

## Example Usage

```typescript
import { ListObservabilityMetricAttributesResponse } from "@vercel/sdk/models/listobservabilitymetricattributesop.js";

let value: ListObservabilityMetricAttributesResponse = {
  headers: {
    "key": [
      "<value 1>",
    ],
    "key1": [
      "<value 1>",
    ],
  },
  result: {
    metric: "<value>",
    attributes: [
      "<value 1>",
      "<value 2>",
    ],
    pagination: {
      hasMore: false,
      nextCursor: "<value>",
    },
  },
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `headers`                                                                                                          | Record<string, *string*[]>                                                                                         | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `result`                                                                                                           | [models.ListObservabilityMetricAttributesResponseBody](../models/listobservabilitymetricattributesresponsebody.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |