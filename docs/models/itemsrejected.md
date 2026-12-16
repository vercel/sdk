# ItemsRejected

## Example Usage

```typescript
import { ItemsRejected } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsRejected = {
  decisionHistory: [],
  hash: "<value>",
  modifiedAt: 2416.94,
  modifiedBy: "<value>",
  value: "<value>",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `decisionHistory`                                                                                                                              | [models.ListPageIntegrityItemsItemsSecurityResponseDecisionHistory](../models/listpageintegrityitemsitemssecurityresponsedecisionhistory.md)[] | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `hash`                                                                                                                                         | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `modifiedAt`                                                                                                                                   | *number*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `modifiedBy`                                                                                                                                   | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `modifier`                                                                                                                                     | [models.ListPageIntegrityItemsItemsSecurityModifier](../models/listpageintegrityitemsitemssecuritymodifier.md)                                 | :heavy_minus_sign:                                                                                                                             | Who last approved or rejected the item, when recorded.                                                                                         |
| `value`                                                                                                                                        | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |