# PutPerimeterRequestBody

## Example Usage

```typescript
import { PutPerimeterRequestBody } from "@vercel/sdk/models/putperimeterop.js";

let value: PutPerimeterRequestBody = {
  policy: {},
  authorizedWorkloads: [
    {
      ownerId: "<id>",
      projectId: "<id>",
      workloadType: "<value>",
    },
  ],
  defaultRoute: {
    directInternet: {},
  },
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `policy`                                                     | [models.PutPerimeterPolicy](../models/putperimeterpolicy.md) | :heavy_check_mark:                                           | `null` stores the perimeter without a policy.                |
| `authorizedWorkloads`                                        | *models.PutPerimeterAuthorizedWorkloads*[]                   | :heavy_check_mark:                                           | An empty array authorizes no workloads.                      |
| `defaultRoute`                                               | *models.PutPerimeterDefaultRoute*                            | :heavy_check_mark:                                           | N/A                                                          |
| `routes`                                                     | *models.PutPerimeterRoutes*[]                                | :heavy_minus_sign:                                           | N/A                                                          |
| `description`                                                | *string*                                                     | :heavy_minus_sign:                                           | A description of the change.                                 |