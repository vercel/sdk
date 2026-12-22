# GetObservabilitySchemaByMetricIdResponseBody

## Example Usage

```typescript
import { GetObservabilitySchemaByMetricIdResponseBody } from "@vercel/sdk/models/getobservabilityschemabymetricidop.js";

let value: GetObservabilitySchemaByMetricIdResponseBody = {
  aggregations: [],
  defaultAggregation: "<value>",
  description:
    "amidst tightly around gym outside anaesthetise boohoo austere instead",
  dimensions: [
    {
      label: "<value>",
      name: "<value>",
    },
  ],
  id: "<id>",
  unit: "degree Celsius",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `aggregations`                                 | *string*[]                                     | :heavy_check_mark:                             | N/A                                            |
| `defaultAggregation`                           | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `description`                                  | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `dimensions`                                   | [models.Dimensions](../models/dimensions.md)[] | :heavy_check_mark:                             | N/A                                            |
| `id`                                           | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `unit`                                         | *string*                                       | :heavy_check_mark:                             | N/A                                            |