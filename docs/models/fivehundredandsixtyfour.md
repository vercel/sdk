# FiveHundredAndSixtyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyFour } from "@vercel/sdk/models/fivehundredandfiftytwo.js";

let value: FiveHundredAndSixtyFour = {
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
| `next`                               | *models.UserEventPayload564Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload564Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |