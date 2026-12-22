# GetObservabilityMetricMetadataMetadata

Team-wide metadata for the metric, or null if none is configured.

## Example Usage

```typescript
import { GetObservabilityMetricMetadataMetadata } from "@vercel/sdk/models/getobservabilitymetricmetadataop.js";

let value: GetObservabilityMetricMetadataMetadata = {
  metric: "<value>",
  unit: "bytes",
  createdAt: "1719971084619",
  updatedAt: "1735666601430",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `metric`                                                                                     | *string*                                                                                     | :heavy_check_mark:                                                                           | Name of the custom metric.                                                                   |
| `description`                                                                                | *string*                                                                                     | :heavy_minus_sign:                                                                           | Team-defined explanation of what the metric measures.                                        |
| `unit`                                                                                       | [models.GetObservabilityMetricMetadataUnit](../models/getobservabilitymetricmetadataunit.md) | :heavy_check_mark:                                                                           | Display unit for the metric.                                                                 |
| `createdAt`                                                                                  | *string*                                                                                     | :heavy_check_mark:                                                                           | Time the metadata was first saved.                                                           |
| `updatedAt`                                                                                  | *string*                                                                                     | :heavy_check_mark:                                                                           | Time the metadata was last updated.                                                          |