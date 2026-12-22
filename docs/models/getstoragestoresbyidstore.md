# GetStorageStoresByIdStore

The requested store.

## Example Usage

```typescript
import { GetStorageStoresByIdStore } from "@vercel/sdk/models/getstoragestoresbyidop.js";

let value: GetStorageStoresByIdStore = {
  projectsMetadata: [
    {
      environments: [
        "<value 1>",
      ],
      environmentVariables: [
        "<value 1>",
        "<value 2>",
      ],
      envVarPrefix: "<value>",
      id: "<id>",
      name: "<value>",
      projectId: "<id>",
    },
  ],
  status: "limits-exceeded-suspended",
  usageQuotaExceeded: false,
  billingState: "active",
  createdAt: 6008.21,
  id: "<id>",
  name: "<value>",
  ownerId: "<id>",
  type: "postgres",
  updatedAt: 4690.53,
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `projectFilter`                                                                                    | [models.ProjectFilter](../models/projectfilter.md)                                                 | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `projectsMetadata`                                                                                 | [models.GetStorageStoresByIdProjectsMetadata](../models/getstoragestoresbyidprojectsmetadata.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `status`                                                                                           | [models.GetStorageStoresByIdStatus](../models/getstoragestoresbyidstatus.md)                       | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `totalConnectedProjects`                                                                           | *number*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `usageQuotaExceeded`                                                                               | *boolean*                                                                                          | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `billingState`                                                                                     | [models.BillingState](../models/billingstate.md)                                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `createdAt`                                                                                        | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `id`                                                                                               | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `inactiveDeletesAt`                                                                                | *number*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `locked`                                                                                           | *boolean*                                                                                          | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `lockedUpdatedAt`                                                                                  | *number*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `lockedUpdatedBy`                                                                                  | *string*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `name`                                                                                             | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `ownerId`                                                                                          | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `type`                                                                                             | [models.GetStorageStoresByIdType](../models/getstoragestoresbyidtype.md)                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `updatedAt`                                                                                        | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |