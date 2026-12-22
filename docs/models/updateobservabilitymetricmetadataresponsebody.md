# UpdateObservabilityMetricMetadataResponseBody

The stored metadata.

## Example Usage

```typescript
import { UpdateObservabilityMetricMetadataResponseBody } from "@vercel/sdk/models/updateobservabilitymetricmetadataop.js";

let value: UpdateObservabilityMetricMetadataResponseBody = {
  metadata: {
    metric: "<value>",
    unit: "bytes",
    createdAt: "1735151628690",
    updatedAt: "1735658650698",
  },
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                                 | [models.UpdateObservabilityMetricMetadataMetadata](../models/updateobservabilitymetricmetadatametadata.md) | :heavy_check_mark:                                                                                         | Team-wide metadata after the update.                                                                       |