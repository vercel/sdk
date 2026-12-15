# OneHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndSeventeen } from "@vercel/sdk/models/onehundredandone.js";

let value: OneHundredAndSeventeen = {
  justification: "<value>",
  previousStatus: "<value>",
  projectId: "<id>",
  url: "https://legal-community.info",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `approvalScope`                                                        | [models.ApprovalScope](../models/approvalscope.md)                     | :heavy_minus_sign:                                                     | N/A                                                                    |
| `justification`                                                        | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `kind`                                                                 | [models.UserEventPayload117Kind](../models/usereventpayload117kind.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `previousStatus`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectId`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `url`                                                                  | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |