# UpdateObservabilityMetricMetadataRequestBody

Uncompressed UTF-8 JSON, up to 65,536 bytes.

## Example Usage

```typescript
import { UpdateObservabilityMetricMetadataRequestBody } from "@vercel/sdk/models/updateobservabilitymetricmetadataop.js";

let value: UpdateObservabilityMetricMetadataRequestBody = {
  unit: "terabytes",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`                                                                                                                                  | *string*                                                                                                                                       | :heavy_minus_sign:                                                                                                                             | Explanation of what the metric measures. Omitting this field clears the stored description. Text must contain 1–500 characters after trimming. |
| `unit`                                                                                                                                         | [models.UpdateObservabilityMetricMetadataUnit](../models/updateobservabilitymetricmetadataunit.md)                                             | :heavy_check_mark:                                                                                                                             | Unit used to display metric values. Changing the unit does not convert existing observations.                                                  |