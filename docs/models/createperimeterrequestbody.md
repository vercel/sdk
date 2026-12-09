# CreatePerimeterRequestBody

## Example Usage

```typescript
import { CreatePerimeterRequestBody } from "@vercel/sdk/models/createperimeterop.js";

let value: CreatePerimeterRequestBody = {
  metadata: {
    name: "<value>",
  },
  defaultRoute: {
    secureCompute: {
      networks: [
        {
          networkId: "<id>",
          region: "<value>",
        },
      ],
    },
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `metadata`                                                             | [models.CreatePerimeterMetadata](../models/createperimetermetadata.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `policy`                                                               | [models.CreatePerimeterPolicy](../models/createperimeterpolicy.md)     | :heavy_minus_sign:                                                     | N/A                                                                    |
| `authorizedWorkloads`                                                  | *models.CreatePerimeterAuthorizedWorkloads*[]                          | :heavy_minus_sign:                                                     | N/A                                                                    |
| `defaultRoute`                                                         | *models.CreatePerimeterDefaultRoute*                                   | :heavy_check_mark:                                                     | N/A                                                                    |
| `routes`                                                               | *models.CreatePerimeterRoutes*[]                                       | :heavy_minus_sign:                                                     | N/A                                                                    |