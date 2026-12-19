# FiveHundredAndEighty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighty } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: FiveHundredAndEighty = {
  next: {
    access: "none",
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
| `next`                               | *models.UserEventPayload580Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload580Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |