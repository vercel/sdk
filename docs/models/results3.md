# Results3

Index-aligned with the request's items.

## Example Usage

```typescript
import { Results3 } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: Results3 = {
  allowlistScope: "url",
  id: "<id>",
  justification: "<value>",
  kind: "connectSrc",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "app",
  },
  status: "rejected",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `allowlistScope`                                                                                                                   | [models.ResultsAllowlistScope](../models/resultsallowlistscope.md)                                                                 | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `approvalScope`                                                                                                                    | [models.BatchApprovePageIntegrityItemsResultsApprovalScope](../models/batchapprovepageintegrityitemsresultsapprovalscope.md)       | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `justification`                                                                                                                    | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `kind`                                                                                                                             | [models.BatchApprovePageIntegrityItemsResultsSecurityKind](../models/batchapprovepageintegrityitemsresultssecuritykind.md)         | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `modifiedBy`                                                                                                                       | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `modifier`                                                                                                                         | [models.BatchApprovePageIntegrityItemsResultsSecurityModifier](../models/batchapprovepageintegrityitemsresultssecuritymodifier.md) | :heavy_check_mark:                                                                                                                 | Who made the decision.                                                                                                             |
| `status`                                                                                                                           | [models.BatchApprovePageIntegrityItemsResultsSecurityStatus](../models/batchapprovepageintegrityitemsresultssecuritystatus.md)     | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |