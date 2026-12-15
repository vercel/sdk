# BatchDeletePageIntegrityItemsResponseBody

## Example Usage

```typescript
import { BatchDeletePageIntegrityItemsResponseBody } from "@vercel/sdk/models/batchdeletepageintegrityitemsop.js";

let value: BatchDeletePageIntegrityItemsResponseBody = {
  failed: 4074.29,
  results: [],
  succeeded: 5416.92,
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `failed`                                                                                           | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `results`                                                                                          | [models.BatchDeletePageIntegrityItemsResults](../models/batchdeletepageintegrityitemsresults.md)[] | :heavy_check_mark:                                                                                 | Index-aligned with the request's items; `error` is set when the item failed.                       |
| `succeeded`                                                                                        | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |