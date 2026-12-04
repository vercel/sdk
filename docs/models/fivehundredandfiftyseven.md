# FiveHundredAndFiftySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftySeven } from "@vercel/sdk/models/fivehundredandtwentyfive.js";

let value: FiveHundredAndFiftySeven = {
  next: {
    access: "none",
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
| `next`                               | *models.UserEventPayload557Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload557Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |