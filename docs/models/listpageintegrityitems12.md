# ListPageIntegrityItems12

## Example Usage

```typescript
import { ListPageIntegrityItems12 } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItems12 = {
  approved: [],
  headerName: "<value>",
  id: "<id>",
  kind: "header",
  pending: [
    {
      decisionHistory: [],
      firstSeen: 4404.61,
      hash: "<value>",
      lastSeen: 922.92,
      observationCount: 5386.09,
      sampleDeploymentId: null,
      samplePath: "<value>",
      value: "<value>",
    },
  ],
  rejected: [],
};
```

## Fields

| Field                                      | Type                                       | Required                                   | Description                                |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| `approved`                                 | [models.Approved](../models/approved.md)[] | :heavy_check_mark:                         | N/A                                        |
| `headerName`                               | *string*                                   | :heavy_check_mark:                         | N/A                                        |
| `id`                                       | *string*                                   | :heavy_check_mark:                         | N/A                                        |
| `kind`                                     | *"header"*                                 | :heavy_check_mark:                         | N/A                                        |
| `pending`                                  | [models.Pending](../models/pending.md)[]   | :heavy_check_mark:                         | N/A                                        |
| `rejected`                                 | [models.Rejected](../models/rejected.md)[] | :heavy_check_mark:                         | N/A                                        |