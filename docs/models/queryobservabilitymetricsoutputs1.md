# QueryObservabilityMetricsOutputs1

## Example Usage

```typescript
import { QueryObservabilityMetricsOutputs1 } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsOutputs1 = {
  kind: "metric",
  metric: "<value>",
  aggregation: "min",
  unit: "steradian",
  source: {
    event: "<value>",
    kind: "raw",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `kind`                                                                                               | *"metric"*                                                                                           | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `metric`                                                                                             | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `aggregation`                                                                                        | [models.OutputsAggregation](../models/outputsaggregation.md)                                         | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `per`                                                                                                | [models.OutputsPer](../models/outputsper.md)                                                         | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `normalize`                                                                                          | [models.OutputsNormalize](../models/outputsnormalize.md)                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `unit`                                                                                               | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `source`                                                                                             | [models.QueryObservabilityMetricsOutputsSource](../models/queryobservabilitymetricsoutputssource.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |