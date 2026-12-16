# BatchApprovePageIntegrityItemsResults1

Index-aligned with the request's items.

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsResults1 } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsResults1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "user",
  },
  status: "rejected",
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `approvalScope`                                                  | [models.ResultsApprovalScope](../models/resultsapprovalscope.md) | :heavy_minus_sign:                                               | N/A                                                              |
| `id`                                                             | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `justification`                                                  | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `kind`                                                           | [models.ResultsKind](../models/resultskind.md)                   | :heavy_check_mark:                                               | N/A                                                              |
| `modifiedBy`                                                     | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `modifier`                                                       | [models.ResultsModifier](../models/resultsmodifier.md)           | :heavy_check_mark:                                               | Who made the decision.                                           |
| `status`                                                         | [models.ResultsStatus](../models/resultsstatus.md)               | :heavy_check_mark:                                               | N/A                                                              |