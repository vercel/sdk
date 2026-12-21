# OneHundredAndTwentyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndTwentyOne } from "@vercel/sdk/models/usereventjobpayload629nsnbsideeffect.js";

let value: OneHundredAndTwentyOne = {
  justification: "<value>",
  previousStatus: "<value>",
  projectId: "<id>",
  url: "https://warped-turret.info/",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `approvalScope`                                                        | [models.ApprovalScope](../models/approvalscope.md)                     | :heavy_minus_sign:                                                     | N/A                                                                    |
| `justification`                                                        | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `kind`                                                                 | [models.UserEventPayload121Kind](../models/usereventpayload121kind.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `previousStatus`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectId`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `url`                                                                  | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |