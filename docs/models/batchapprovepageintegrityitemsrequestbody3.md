# BatchApprovePageIntegrityItemsRequestBody3

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsRequestBody3 } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsRequestBody3 = {
  kind: "connectSrc",
  justification: "<value>",
  items: [],
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `kind`                                                                                                                                 | *"connectSrc"*                                                                                                                         | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `justification`                                                                                                                        | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `items`                                                                                                                                | [models.BatchApprovePageIntegrityItemsRequestBodySecurityItems](../models/batchapprovepageintegrityitemsrequestbodysecurityitems.md)[] | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `scope`                                                                                                                                | [models.BatchApprovePageIntegrityItemsRequestBodySecurityScope](../models/batchapprovepageintegrityitemsrequestbodysecurityscope.md)   | :heavy_minus_sign:                                                                                                                     | N/A                                                                                                                                    |