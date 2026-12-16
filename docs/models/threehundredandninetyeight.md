# ThreeHundredAndNinetyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyEight } from "@vercel/sdk/models/threehundredandseventyone.js";

let value: ThreeHundredAndNinetyEight = {
  expiresAt: 1390.5,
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