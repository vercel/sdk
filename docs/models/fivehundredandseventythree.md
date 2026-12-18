# FiveHundredAndSeventyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyThree } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: FiveHundredAndSeventyThree = {
  next: {
    access: "unlimited",
  },
  previous: {
    access: "limited",
    limit: "<value>",
  },
  userId: "<id>",
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload573Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload573Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |