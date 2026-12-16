# BatchRejectPageIntegrityItemsRequestBody2

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsRequestBody2 } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsRequestBody2 = {
  kind: "header",
  items: [],
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `kind`                                                                                                                               | *"header"*                                                                                                                           | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `justification`                                                                                                                      | *string*                                                                                                                             | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `items`                                                                                                                              | [models.BatchRejectPageIntegrityItemsRequestBodySecurityItems](../models/batchrejectpageintegrityitemsrequestbodysecurityitems.md)[] | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |