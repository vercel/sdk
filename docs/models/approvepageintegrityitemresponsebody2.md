# ApprovePageIntegrityItemResponseBody2

## Example Usage

```typescript
import { ApprovePageIntegrityItemResponseBody2 } from "@vercel/sdk/models/approvepageintegrityitemop.js";

let value: ApprovePageIntegrityItemResponseBody2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: "<value>",
  status: "approved",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `hash`                                                                                                                       | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `id`                                                                                                                         | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `justification`                                                                                                              | *string*                                                                                                                     | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `kind`                                                                                                                       | *"header"*                                                                                                                   | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `modifiedBy`                                                                                                                 | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `modifier`                                                                                                                   | [models.ResponseBodyModifier](../models/responsebodymodifier.md)                                                             | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `status`                                                                                                                     | [models.ApprovePageIntegrityItemResponseBodySecurityStatus](../models/approvepageintegrityitemresponsebodysecuritystatus.md) | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |