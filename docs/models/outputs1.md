# Outputs1

## Example Usage

```typescript
import { Outputs1 } from "@vercel/sdk/models/observabilityapierrorresponse.js";

let value: Outputs1 = {
  kind: "metric",
  metric: "<value>",
  aggregation: "p99",
  unit: "hertz",
  source: {
    event: "<value>",
    kind: "raw",
  },
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `kind`                                             | *"metric"*                                         | :heavy_check_mark:                                 | N/A                                                |
| `metric`                                           | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `aggregation`                                      | [models.Aggregation](../models/aggregation.md)     | :heavy_check_mark:                                 | N/A                                                |
| `per`                                              | [models.Per](../models/per.md)                     | :heavy_minus_sign:                                 | N/A                                                |
| `normalize`                                        | [models.Normalize](../models/normalize.md)         | :heavy_minus_sign:                                 | N/A                                                |
| `unit`                                             | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `source`                                           | [models.OutputsSource](../models/outputssource.md) | :heavy_check_mark:                                 | N/A                                                |