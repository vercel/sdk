# OneHundredAndNineteen

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNineteen } from "@vercel/sdk/models/microfrontends1.js";

let value: OneHundredAndNineteen = {
  justification: "<value>",
  previousStatus: "<value>",
  projectId: "<id>",
  url: "https://messy-providence.info/",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `approvalScope`                                                        | [models.ApprovalScope](../models/approvalscope.md)                     | :heavy_minus_sign:                                                     | N/A                                                                    |
| `justification`                                                        | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `kind`                                                                 | [models.UserEventPayload119Kind](../models/usereventpayload119kind.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `previousStatus`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectId`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `url`                                                                  | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |