# OneHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndTwentyThree } from "@vercel/sdk/models/usereventjobpayload6210gitcomments.js";

let value: OneHundredAndTwentyThree = {
  justification: "<value>",
  previousStatus: "<value>",
  projectId: "<id>",
  url: "https://squiggly-coil.info",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `approvalScope`                                    | [models.ApprovalScope](../models/approvalscope.md) | :heavy_minus_sign:                                 | N/A                                                |
| `justification`                                    | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `kind`                                             | [models.PayloadKind](../models/payloadkind.md)     | :heavy_minus_sign:                                 | N/A                                                |
| `previousStatus`                                   | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `projectId`                                        | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `url`                                              | *string*                                           | :heavy_check_mark:                                 | N/A                                                |