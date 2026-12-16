# ApprovePageIntegrityItemResponseBody1

## Example Usage

```typescript
import { ApprovePageIntegrityItemResponseBody1 } from "@vercel/sdk/models/approvepageintegrityitemop.js";

let value: ApprovePageIntegrityItemResponseBody1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  status: "rejected",
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `approvalScope`                                                                                              | [models.ResponseBodyApprovalScope](../models/responsebodyapprovalscope.md)                                   | :heavy_minus_sign:                                                                                           | N/A                                                                                                          |
| `id`                                                                                                         | *string*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `justification`                                                                                              | *string*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `kind`                                                                                                       | *"script"*                                                                                                   | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `modifiedBy`                                                                                                 | *string*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `modifier`                                                                                                   | [models.Modifier](../models/modifier.md)                                                                     | :heavy_minus_sign:                                                                                           | N/A                                                                                                          |
| `status`                                                                                                     | [models.ApprovePageIntegrityItemResponseBodyStatus](../models/approvepageintegrityitemresponsebodystatus.md) | :heavy_check_mark:                                                                                           | N/A                                                                                                          |