# FiveHundredAndSixtyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyOne } from "@vercel/sdk/models/fivehundredandfortynine.js";

let value: FiveHundredAndSixtyOne = {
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
| `next`                               | *models.UserEventPayload561Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload561Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |