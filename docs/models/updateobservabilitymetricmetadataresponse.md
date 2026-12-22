# UpdateObservabilityMetricMetadataResponse

## Example Usage

```typescript
import { UpdateObservabilityMetricMetadataResponse } from "@vercel/sdk/models/updateobservabilitymetricmetadataop.js";

let value: UpdateObservabilityMetricMetadataResponse = {
  headers: {
    "key": [],
  },
  result: {
    metadata: {
      metric: "<value>",
      unit: "bytes",
      createdAt: "1735151628690",
      updatedAt: "1735658650698",
    },
  },
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `headers`                                                                                                          | Record<string, *string*[]>                                                                                         | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `result`                                                                                                           | [models.UpdateObservabilityMetricMetadataResponseBody](../models/updateobservabilitymetricmetadataresponsebody.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |