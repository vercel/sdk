# BatchRejectPageIntegrityItemsResponseBody

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsResponseBody } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsResponseBody = {
  failed: 5937.07,
  results: [],
  succeeded: 1545.58,
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `failed`                                        | *number*                                        | :heavy_check_mark:                              | N/A                                             |
| `results`                                       | *models.BatchRejectPageIntegrityItemsResults*[] | :heavy_check_mark:                              | Index-aligned with the request's items.         |
| `succeeded`                                     | *number*                                        | :heavy_check_mark:                              | N/A                                             |