# RejectPageIntegrityItemRequestBody3

## Example Usage

```typescript
import { RejectPageIntegrityItemRequestBody3 } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemRequestBody3 = {
  kind: "connectSrc",
  id: "<id>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `kind`                                                                     | *"connectSrc"*                                                             | :heavy_check_mark:                                                         | N/A                                                                        |
| `id`                                                                       | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `justification`                                                            | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `allowlistScope`                                                           | [models.RequestBodyAllowlistScope](../models/requestbodyallowlistscope.md) | :heavy_minus_sign:                                                         | N/A                                                                        |