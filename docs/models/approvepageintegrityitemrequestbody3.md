# ApprovePageIntegrityItemRequestBody3

## Example Usage

```typescript
import { ApprovePageIntegrityItemRequestBody3 } from "@vercel/sdk/models/approvepageintegrityitemop.js";

let value: ApprovePageIntegrityItemRequestBody3 = {
  kind: "connectSrc",
  id: "<id>",
  justification: "<value>",
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `kind`                                                                                                   | *"connectSrc"*                                                                                           | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `id`                                                                                                     | *string*                                                                                                 | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `justification`                                                                                          | *string*                                                                                                 | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `allowlistScope`                                                                                         | [models.AllowlistScope](../models/allowlistscope.md)                                                     | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |
| `scope`                                                                                                  | [models.ApprovePageIntegrityItemRequestBodyScope](../models/approvepageintegrityitemrequestbodyscope.md) | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |