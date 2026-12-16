# BatchApprovePageIntegrityItemsResponseBody

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsResponseBody } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsResponseBody = {
  failed: 8476.92,
  results: [
    {
      error: {
        code: "conflict",
        message: "<value>",
      },
      id: "<id>",
    },
  ],
  succeeded: 651.65,
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `failed`                                         | *number*                                         | :heavy_check_mark:                               | N/A                                              |
| `results`                                        | *models.BatchApprovePageIntegrityItemsResults*[] | :heavy_check_mark:                               | Index-aligned with the request's items.          |
| `succeeded`                                      | *number*                                         | :heavy_check_mark:                               | N/A                                              |