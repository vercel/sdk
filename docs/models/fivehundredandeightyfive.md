# FiveHundredAndEightyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyFive } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: FiveHundredAndEightyFive = {
  next: {
    access: "unlimited",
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
| `next`                               | *models.UserEventPayload585Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload585Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |