# BatchDeletePageIntegrityItemsRequestBody2

## Example Usage

```typescript
import { BatchDeletePageIntegrityItemsRequestBody2 } from "@vercel/sdk/models/batchdeletepageintegrityitemsop.js";

let value: BatchDeletePageIntegrityItemsRequestBody2 = {
  kind: "header",
  items: [
    {
      id: "<id>",
    },
  ],
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `kind`                                                                                                                               | *"header"*                                                                                                                           | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `items`                                                                                                                              | [models.BatchDeletePageIntegrityItemsRequestBodySecurityItems](../models/batchdeletepageintegrityitemsrequestbodysecurityitems.md)[] | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |