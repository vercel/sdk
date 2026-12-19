# OneHundredAndTwenty

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndTwenty } from "@vercel/sdk/models/onehundredandeighteen.js";

let value: OneHundredAndTwenty = {
  justification: "<value>",
  previousStatus: "<value>",
  projectId: "<id>",
  url: "https://basic-alligator.net/",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `approvalScope`                                                        | [models.ApprovalScope](../models/approvalscope.md)                     | :heavy_minus_sign:                                                     | N/A                                                                    |
| `justification`                                                        | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `kind`                                                                 | [models.UserEventPayload120Kind](../models/usereventpayload120kind.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `previousStatus`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectId`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `url`                                                                  | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |