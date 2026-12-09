# Perimeter

A Perimeter and its active configuration.

## Example Usage

```typescript
import { Perimeter } from "@vercel/sdk/models/perimeter.js";

let value: Perimeter = {
  defaultRoute: {
    secureCompute: {
      networks: [
        {
          networkId: "<id>",
          region: "iad1",
        },
      ],
    },
  },
  metadata: {
    createdAt: "1730603965899",
    id: "pmtr_a1b2c3d4e5f6g7h8i9j0k1l2m3n4",
    name: "payments-prod",
    ownerId: "<id>",
    version: 4598.27,
  },
  routes: [
    {
      match: {},
      route: {
        directInternet: {
          "key": "<value>",
          "key1": "<value>",
          "key2": "<value>",
        },
      },
    },
  ],
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `authorizedWorkloads`                                                                                                                              | [models.AuthorizedWorkloads](../models/authorizedworkloads.md)[]                                                                                   | :heavy_minus_sign:                                                                                                                                 | N/A                                                                                                                                                |
| `defaultRoute`                                                                                                                                     | *models.DefaultRoute*                                                                                                                              | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `metadata`                                                                                                                                         | [models.PerimeterMetadata](../models/perimetermetadata.md)                                                                                         | :heavy_check_mark:                                                                                                                                 | Perimeter identity and version metadata.                                                                                                           |
| `policy`                                                                                                                                           | *models.Policy*                                                                                                                                    | :heavy_minus_sign:                                                                                                                                 | N/A                                                                                                                                                |
| `routes`                                                                                                                                           | *models.Routes*[]                                                                                                                                  | :heavy_minus_sign:                                                                                                                                 | Traffic no rule matches uses `defaultRoute`. At most one rule is supported, and at most one of `defaultRoute` or a rule may target Secure Compute. |