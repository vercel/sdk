# BatchDeletePageIntegrityItemsResults

Index-aligned with the request's items; `error` is set when the item failed.

## Example Usage

```typescript
import { BatchDeletePageIntegrityItemsResults } from "@vercel/sdk/models/batchdeletepageintegrityitemsop.js";

let value: BatchDeletePageIntegrityItemsResults = {
  id: "<id>",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `error`                                                                                      | [models.BatchDeletePageIntegrityItemsError](../models/batchdeletepageintegrityitemserror.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `id`                                                                                         | *string*                                                                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |