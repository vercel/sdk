# UpdateObservabilityMetricMetadataMetadata

Team-wide metadata after the update.

## Example Usage

```typescript
import { UpdateObservabilityMetricMetadataMetadata } from "@vercel/sdk/models/updateobservabilitymetricmetadataop.js";

let value: UpdateObservabilityMetricMetadataMetadata = {
  metric: "<value>",
  unit: "kilobytes",
  createdAt: "1704780321764",
  updatedAt: "1735667801263",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `metric`                                                                                                                     | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | Name of the custom metric.                                                                                                   |
| `description`                                                                                                                | *string*                                                                                                                     | :heavy_minus_sign:                                                                                                           | Team-defined explanation of what the metric measures.                                                                        |
| `unit`                                                                                                                       | [models.UpdateObservabilityMetricMetadataObservabilityUnit](../models/updateobservabilitymetricmetadataobservabilityunit.md) | :heavy_check_mark:                                                                                                           | Display unit for the metric.                                                                                                 |
| `createdAt`                                                                                                                  | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | Time the metadata was first saved.                                                                                           |
| `updatedAt`                                                                                                                  | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | Time the metadata was last updated.                                                                                          |