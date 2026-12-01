# FiveHundredAndFiftyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyTwo } from "@vercel/sdk/models/payloadoutcome.js";

let value: FiveHundredAndFiftyTwo = {
  next: {
    access: "unlimited",
  },
  previous: {
    access: "default",
  },
  userId: "<id>",
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload552Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload552Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |