# FiveHundredAndSixtyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyThree } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: FiveHundredAndSixtyThree = {
  next: {
    access: "none",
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
| `next`                               | *models.UserEventPayload563Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload563Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |