# DeleteObservabilityMetricMetadataResponse

## Example Usage

```typescript
import { DeleteObservabilityMetricMetadataResponse } from "@vercel/sdk/models/deleteobservabilitymetricmetadataop.js";

let value: DeleteObservabilityMetricMetadataResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
    "key1": [
      "<value 1>",
    ],
    "key2": [],
  },
  result: {
    deleted: false,
  },
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `headers`                                                                                                          | Record<string, *string*[]>                                                                                         | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `result`                                                                                                           | [models.DeleteObservabilityMetricMetadataResponseBody](../models/deleteobservabilitymetricmetadataresponsebody.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |