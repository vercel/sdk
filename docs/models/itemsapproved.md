# ItemsApproved

## Example Usage

```typescript
import { ItemsApproved } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsApproved = {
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
  modifiedAt: 1424.38,
  modifiedBy: "<value>",
  value: "<value>",
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `decisionHistory`                                                                                                                                    | [models.ListPageIntegrityItemsItemsSecurityResponse200DecisionHistory](../models/listpageintegrityitemsitemssecurityresponse200decisionhistory.md)[] | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `hash`                                                                                                                                               | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `modifiedAt`                                                                                                                                         | *number*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `modifiedBy`                                                                                                                                         | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `modifier`                                                                                                                                           | [models.ListPageIntegrityItemsItemsSecurityResponseModifier](../models/listpageintegrityitemsitemssecurityresponsemodifier.md)                       | :heavy_minus_sign:                                                                                                                                   | Who last approved or rejected the item, when recorded.                                                                                               |
| `value`                                                                                                                                              | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |