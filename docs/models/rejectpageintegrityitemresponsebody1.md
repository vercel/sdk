# RejectPageIntegrityItemResponseBody1

## Example Usage

```typescript
import { RejectPageIntegrityItemResponseBody1 } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemResponseBody1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  status: "approved",
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `approvalScope`                                                                                                          | [models.RejectPageIntegrityItemResponseBodyApprovalScope](../models/rejectpageintegrityitemresponsebodyapprovalscope.md) | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `id`                                                                                                                     | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `justification`                                                                                                          | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `kind`                                                                                                                   | *"script"*                                                                                                               | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `modifiedBy`                                                                                                             | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `modifier`                                                                                                               | [models.RejectPageIntegrityItemResponseBodyModifier](../models/rejectpageintegrityitemresponsebodymodifier.md)           | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `status`                                                                                                                 | [models.RejectPageIntegrityItemResponseBodyStatus](../models/rejectpageintegrityitemresponsebodystatus.md)               | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |