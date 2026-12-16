# BatchRejectPageIntegrityItemsResults2

Index-aligned with the request's items.

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsResults2 } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsResults2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: null,
  status: "rejected",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `hash`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `justification`                                                                                                                  | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `kind`                                                                                                                           | [models.BatchRejectPageIntegrityItemsResultsSecurityKind](../models/batchrejectpageintegrityitemsresultssecuritykind.md)         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `modifiedBy`                                                                                                                     | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `modifier`                                                                                                                       | [models.BatchRejectPageIntegrityItemsResultsSecurityModifier](../models/batchrejectpageintegrityitemsresultssecuritymodifier.md) | :heavy_minus_sign:                                                                                                               | Who made the decision.                                                                                                           |
| `status`                                                                                                                         | [models.BatchRejectPageIntegrityItemsResultsSecurityStatus](../models/batchrejectpageintegrityitemsresultssecuritystatus.md)     | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |