# ListPageIntegrityItemsItems2

## Example Usage

```typescript
import { ListPageIntegrityItemsItems2 } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItems2 = {
  approved: [
    {
      decisionHistory: [
        {
          actor: {
            id: "<id>",
            type: "system",
          },
          hash: "<value>",
          justification: "<value>",
          status: "approved",
          timestamp: 8751.26,
          userId: "<id>",
        },
      ],
      hash: "<value>",
      modifiedAt: 3256.07,
      modifiedBy: "<value>",
      value: null,
    },
  ],
  headerName: "<value>",
  id: "<id>",
  kind: "header",
  pending: [],
  rejected: [],
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `approved`                                           | [models.ItemsApproved](../models/itemsapproved.md)[] | :heavy_check_mark:                                   | N/A                                                  |
| `headerName`                                         | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `id`                                                 | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `kind`                                               | *"header"*                                           | :heavy_check_mark:                                   | N/A                                                  |
| `pending`                                            | [models.ItemsPending](../models/itemspending.md)[]   | :heavy_check_mark:                                   | N/A                                                  |
| `rejected`                                           | [models.ItemsRejected](../models/itemsrejected.md)[] | :heavy_check_mark:                                   | N/A                                                  |