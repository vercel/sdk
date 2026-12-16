# ListPageIntegrityItemsItems1

## Example Usage

```typescript
import { ListPageIntegrityItemsItems1 } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItems1 = {
  approvalScope: "preview",
  astHash: "<value>",
  contentHash: "<value>",
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "user",
      },
      hash: "<value>",
      justification: "<value>",
      status: "approved",
      timestamp: 5771.46,
      userId: "<id>",
    },
  ],
  firstSeen: 2733,
  id: "<id>",
  justification: "<value>",
  kind: "script",
  lastChecked: 3760.98,
  lastSeen: 6503.93,
  modifiedAt: 2551.21,
  modifiedBy: null,
  seenInPreview: true,
  seenInProduction: false,
  seenOnPages: [
    "<value 1>",
  ],
  source: "crawler",
  staticSignals: {
    destinationHosts: [
      "<value 1>",
      "<value 2>",
    ],
    hasDynamicDestinations: true,
    inputCapture: [
      "<value 1>",
    ],
    networkApis: [
      "<value 1>",
    ],
    targetingKeywords: [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
  },
  status: "approved",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `approvalRuleKey`                                                                                              | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `approvalScope`                                                                                                | [models.ItemsApprovalScope](../models/itemsapprovalscope.md)                                                   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `astHash`                                                                                                      | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `contentHash`                                                                                                  | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `decisionHistory`                                                                                              | [models.ItemsDecisionHistory](../models/itemsdecisionhistory.md)[]                                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `firstSeen`                                                                                                    | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `justification`                                                                                                | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `kind`                                                                                                         | *"script"*                                                                                                     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `lastChecked`                                                                                                  | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `lastSeen`                                                                                                     | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifiedAt`                                                                                                   | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifiedBy`                                                                                                   | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifier`                                                                                                     | [models.ItemsModifier](../models/itemsmodifier.md)                                                             | :heavy_minus_sign:                                                                                             | Who last approved or rejected the item, when recorded.                                                         |
| `seenInPreview`                                                                                                | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `seenInProduction`                                                                                             | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `seenOnPages`                                                                                                  | *string*[]                                                                                                     | :heavy_check_mark:                                                                                             | Recent distinct page paths this script was observed on, newest-first. Absent on legacy rows; surfaced as `[]`. |
| `source`                                                                                                       | [models.ItemsSource](../models/itemssource.md)                                                                 | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `staticSignals`                                                                                                | [models.ItemsStaticSignals](../models/itemsstaticsignals.md)                                                   | :heavy_check_mark:                                                                                             | Static capability signals extracted from a script body at scan time.                                           |
| `status`                                                                                                       | [models.ItemsStatus](../models/itemsstatus.md)                                                                 | :heavy_check_mark:                                                                                             | N/A                                                                                                            |