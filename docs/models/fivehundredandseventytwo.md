# FiveHundredAndSeventyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyTwo } from "@vercel/sdk/models/fivehundredandsixty.js";

let value: FiveHundredAndSeventyTwo = {
  next: {
    access: "limited",
    limit: "<value>",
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
| `next`                               | *models.UserEventPayload572Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload572Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |