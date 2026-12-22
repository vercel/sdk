# GetObservabilityMetricMetadataResponseBody

The stored metadata, or `metadata: null` if none is configured.

## Example Usage

```typescript
import { GetObservabilityMetricMetadataResponseBody } from "@vercel/sdk/models/getobservabilitymetricmetadataop.js";

let value: GetObservabilityMetricMetadataResponseBody = {
  metadata: {
    metric: "<value>",
    unit: "count",
    createdAt: "1718407978106",
    updatedAt: "1735686107764",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                           | [models.GetObservabilityMetricMetadataMetadata](../models/getobservabilitymetricmetadatametadata.md) | :heavy_check_mark:                                                                                   | Team-wide metadata for the metric, or null if none is configured.                                    |