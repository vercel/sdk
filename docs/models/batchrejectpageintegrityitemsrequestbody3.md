# BatchRejectPageIntegrityItemsRequestBody3

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsRequestBody3 } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsRequestBody3 = {
  kind: "connectSrc",
  items: [
    {
      id: "<id>",
    },
  ],
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kind`                                                                                                                                             | *"connectSrc"*                                                                                                                                     | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `justification`                                                                                                                                    | *string*                                                                                                                                           | :heavy_minus_sign:                                                                                                                                 | N/A                                                                                                                                                |
| `items`                                                                                                                                            | [models.BatchRejectPageIntegrityItemsRequestBodySecurityRequestItems](../models/batchrejectpageintegrityitemsrequestbodysecurityrequestitems.md)[] | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |