# BatchApprovePageIntegrityItemsRequestBody1

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsRequestBody1 } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsRequestBody1 = {
  kind: "script",
  justification: "<value>",
  items: [
    {
      id: "<id>",
    },
  ],
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `kind`                                                                                                               | *"script"*                                                                                                           | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `justification`                                                                                                      | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `items`                                                                                                              | [models.RequestBodyItems](../models/requestbodyitems.md)[]                                                           | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `scope`                                                                                                              | [models.BatchApprovePageIntegrityItemsRequestBodyScope](../models/batchapprovepageintegrityitemsrequestbodyscope.md) | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |