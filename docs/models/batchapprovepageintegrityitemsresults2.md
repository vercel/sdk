# BatchApprovePageIntegrityItemsResults2

Index-aligned with the request's items.

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsResults2 } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsResults2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: "<value>",
  status: "approved",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `hash`                                                                                                             | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `id`                                                                                                               | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `justification`                                                                                                    | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `kind`                                                                                                             | [models.BatchApprovePageIntegrityItemsResultsKind](../models/batchapprovepageintegrityitemsresultskind.md)         | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `modifiedBy`                                                                                                       | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `modifier`                                                                                                         | [models.BatchApprovePageIntegrityItemsResultsModifier](../models/batchapprovepageintegrityitemsresultsmodifier.md) | :heavy_minus_sign:                                                                                                 | Who made the decision.                                                                                             |
| `status`                                                                                                           | [models.BatchApprovePageIntegrityItemsResultsStatus](../models/batchapprovepageintegrityitemsresultsstatus.md)     | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |