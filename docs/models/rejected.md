# Rejected

## Example Usage

```typescript
import { Rejected } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: Rejected = {
  decisionHistory: [],
  hash: "<value>",
  modifiedAt: 2776.89,
  modifiedBy: "<value>",
  value: "<value>",
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `decisionHistory`                                                                                                      | [models.ListPageIntegrityItems1SecurityDecisionHistory](../models/listpageintegrityitems1securitydecisionhistory.md)[] | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `hash`                                                                                                                 | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `modifiedAt`                                                                                                           | *number*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `modifiedBy`                                                                                                           | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `modifier`                                                                                                             | [models.ListPageIntegrityItems1SecurityResponseModifier](../models/listpageintegrityitems1securityresponsemodifier.md) | :heavy_minus_sign:                                                                                                     | Who last approved or rejected the item, when recorded.                                                                 |
| `value`                                                                                                                | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |