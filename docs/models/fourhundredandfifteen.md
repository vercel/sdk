# FourHundredAndFifteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFifteen } from "@vercel/sdk/models/usereventpayload394action.js";

let value: FourHundredAndFifteen = {
  expiresAt: 1411.16,
  originSessionId: "<id>",
  sessionId: "<id>",
};
```

## Fields

| Field                            | Type                             | Required                         | Description                      |
| -------------------------------- | -------------------------------- | -------------------------------- | -------------------------------- |
| `expiresAt`                      | *number*                         | :heavy_check_mark:               | UNIX timestamp in milliseconds.  |
| `name`                           | *string*                         | :heavy_minus_sign:               | N/A                              |
| `originSessionId`                | *string*                         | :heavy_check_mark:               | The session it was started from. |
| `sessionId`                      | *string*                         | :heavy_check_mark:               | N/A                              |