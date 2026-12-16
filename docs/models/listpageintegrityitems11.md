# ListPageIntegrityItems11

## Example Usage

```typescript
import { ListPageIntegrityItems11 } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItems11 = {
  approvalScope: "all",
  astHash: "<value>",
  contentHash: "<value>",
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "project",
      },
      hash: "<value>",
      justification: null,
      status: "approved",
      timestamp: 3004.25,
      userId: "<id>",
    },
  ],
  firstSeen: 3234.73,
  id: "<id>",
  justification: null,
  kind: "script",
  lastChecked: 957.17,
  lastSeen: 1250.47,
  modifiedAt: null,
  modifiedBy: null,
  seenInPreview: true,
  seenInProduction: true,
  seenOnPages: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  source: "crawler",
  staticSignals: {
    destinationHosts: [],
    hasDynamicDestinations: true,
    inputCapture: [
      "<value 1>",
    ],
    networkApis: [
      "<value 1>",
      "<value 2>",
    ],
    targetingKeywords: [
      "<value 1>",
      "<value 2>",
    ],
  },
  status: "approved",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `approvalRuleKey`                                                                                              | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `approvalScope`                                                                                                | [models.OneApprovalScope](../models/oneapprovalscope.md)                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `astHash`                                                                                                      | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `contentHash`                                                                                                  | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `decisionHistory`                                                                                              | [models.DecisionHistory](../models/decisionhistory.md)[]                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `firstSeen`                                                                                                    | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `justification`                                                                                                | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `kind`                                                                                                         | *"script"*                                                                                                     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `lastChecked`                                                                                                  | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `lastSeen`                                                                                                     | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifiedAt`                                                                                                   | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifiedBy`                                                                                                   | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `modifier`                                                                                                     | [models.ListPageIntegrityItems1Modifier](../models/listpageintegrityitems1modifier.md)                         | :heavy_minus_sign:                                                                                             | Who last approved or rejected the item, when recorded.                                                         |
| `seenInPreview`                                                                                                | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `seenInProduction`                                                                                             | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `seenOnPages`                                                                                                  | *string*[]                                                                                                     | :heavy_check_mark:                                                                                             | Recent distinct page paths this script was observed on, newest-first. Absent on legacy rows; surfaced as `[]`. |
| `source`                                                                                                       | [models.OneSource](../models/onesource.md)                                                                     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `staticSignals`                                                                                                | [models.StaticSignals](../models/staticsignals.md)                                                             | :heavy_check_mark:                                                                                             | Static capability signals extracted from a script body at scan time.                                           |
| `status`                                                                                                       | [models.OneStatus](../models/onestatus.md)                                                                     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |