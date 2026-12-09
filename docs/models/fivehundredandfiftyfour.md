# FiveHundredAndFiftyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyFour } from "@vercel/sdk/models/fivehundredandthirtysix.js";

let value: FiveHundredAndFiftyFour = {
  next: {
    access: "default",
  },
  previous: {
    access: "none",
  },
  userId: "<id>",
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload554Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload554Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |