# FiveHundredAndEightyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyOne } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: FiveHundredAndEightyOne = {
  next: {
    access: "unlimited",
  },
  previous: {
    access: "unlimited",
  },
  userId: "<id>",
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload581Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload581Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |