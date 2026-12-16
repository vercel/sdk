# BatchRejectPageIntegrityItemsResults1

Index-aligned with the request's items.

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsResults1 } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsResults1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "system",
  },
  status: "rejected",
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `approvalScope`                                                                                                            | [models.BatchRejectPageIntegrityItemsResultsApprovalScope](../models/batchrejectpageintegrityitemsresultsapprovalscope.md) | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `justification`                                                                                                            | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `kind`                                                                                                                     | [models.BatchRejectPageIntegrityItemsResultsKind](../models/batchrejectpageintegrityitemsresultskind.md)                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `modifiedBy`                                                                                                               | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `modifier`                                                                                                                 | [models.BatchRejectPageIntegrityItemsResultsModifier](../models/batchrejectpageintegrityitemsresultsmodifier.md)           | :heavy_check_mark:                                                                                                         | Who made the decision.                                                                                                     |
| `status`                                                                                                                   | [models.BatchRejectPageIntegrityItemsResultsStatus](../models/batchrejectpageintegrityitemsresultsstatus.md)               | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |