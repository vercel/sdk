# RejectPageIntegrityItemResponseBody2

## Example Usage

```typescript
import { RejectPageIntegrityItemResponseBody2 } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemResponseBody2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: "<value>",
  status: "approved",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `hash`                                                                                                                         | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `id`                                                                                                                           | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `justification`                                                                                                                | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `kind`                                                                                                                         | *"header"*                                                                                                                     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `modifiedBy`                                                                                                                   | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `modifier`                                                                                                                     | [models.RejectPageIntegrityItemResponseBodySecurityModifier](../models/rejectpageintegrityitemresponsebodysecuritymodifier.md) | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `status`                                                                                                                       | [models.RejectPageIntegrityItemResponseBodySecurityStatus](../models/rejectpageintegrityitemresponsebodysecuritystatus.md)     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |