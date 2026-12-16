# Approved

## Example Usage

```typescript
import { Approved } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: Approved = {
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "system",
      },
      hash: "<value>",
      justification: "<value>",
      status: "approved",
      timestamp: 5042.11,
      userId: "<id>",
    },
  ],
  hash: "<value>",
  modifiedAt: 3741.9,
  modifiedBy: "<value>",
  value: "<value>",
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `decisionHistory`                                                                                                                      | [models.ListPageIntegrityItems1SecurityResponseDecisionHistory](../models/listpageintegrityitems1securityresponsedecisionhistory.md)[] | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `hash`                                                                                                                                 | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `modifiedAt`                                                                                                                           | *number*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `modifiedBy`                                                                                                                           | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `modifier`                                                                                                                             | [models.ListPageIntegrityItems1SecurityModifier](../models/listpageintegrityitems1securitymodifier.md)                                 | :heavy_minus_sign:                                                                                                                     | Who last approved or rejected the item, when recorded.                                                                                 |
| `value`                                                                                                                                | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |