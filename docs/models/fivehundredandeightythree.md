# FiveHundredAndEightyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyThree } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndEightyThree = {
  next: {
    access: "none",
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
| `next`                               | *models.UserEventPayload583Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload583Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |