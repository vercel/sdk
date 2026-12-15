# BatchRejectPageIntegrityItemsResults3

Index-aligned with the request's items.

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsResults3 } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsResults3 = {
  allowlistScope: "url",
  id: "<id>",
  justification: "<value>",
  kind: "connectSrc",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "system",
  },
  status: "approved",
};
```

## Fields

| Field                                                                                                                                            | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `allowlistScope`                                                                                                                                 | [models.BatchRejectPageIntegrityItemsResultsAllowlistScope](../models/batchrejectpageintegrityitemsresultsallowlistscope.md)                     | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `approvalScope`                                                                                                                                  | [models.BatchRejectPageIntegrityItemsResultsSecurityApprovalScope](../models/batchrejectpageintegrityitemsresultssecurityapprovalscope.md)       | :heavy_minus_sign:                                                                                                                               | N/A                                                                                                                                              |
| `id`                                                                                                                                             | *string*                                                                                                                                         | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `justification`                                                                                                                                  | *string*                                                                                                                                         | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `kind`                                                                                                                                           | [models.BatchRejectPageIntegrityItemsResultsSecurityResponseKind](../models/batchrejectpageintegrityitemsresultssecurityresponsekind.md)         | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `modifiedBy`                                                                                                                                     | *string*                                                                                                                                         | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `modifier`                                                                                                                                       | [models.BatchRejectPageIntegrityItemsResultsSecurityResponseModifier](../models/batchrejectpageintegrityitemsresultssecurityresponsemodifier.md) | :heavy_check_mark:                                                                                                                               | Who made the decision.                                                                                                                           |
| `status`                                                                                                                                         | [models.BatchRejectPageIntegrityItemsResultsSecurityResponseStatus](../models/batchrejectpageintegrityitemsresultssecurityresponsestatus.md)     | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |