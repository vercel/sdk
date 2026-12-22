# GetObservabilityMetricMetadataResponse

## Example Usage

```typescript
import { GetObservabilityMetricMetadataResponse } from "@vercel/sdk/models/getobservabilitymetricmetadataop.js";

let value: GetObservabilityMetricMetadataResponse = {
  headers: {},
  result: {
    metadata: {
      metric: "<value>",
      unit: "count",
      createdAt: "1718407978106",
      updatedAt: "1735686107764",
    },
  },
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `headers`                                                                                                    | Record<string, *string*[]>                                                                                   | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `result`                                                                                                     | [models.GetObservabilityMetricMetadataResponseBody](../models/getobservabilitymetricmetadataresponsebody.md) | :heavy_check_mark:                                                                                           | N/A                                                                                                          |