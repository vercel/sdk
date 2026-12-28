# FiveHundredAndEightySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightySeven } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndEightySeven = {
  next: {
    access: "default",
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
| `next`                               | *models.UserEventPayload587Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload587Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |