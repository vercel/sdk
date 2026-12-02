# FiveHundredAndFiftyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyThree } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFiftyThree = {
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
| `next`                               | *models.UserEventPayload553Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload553Previous* | :heavy_check_mark:                   | N/A                                  |
| `userId`                             | *string*                             | :heavy_check_mark:                   | N/A                                  |
| `userName`                           | *string*                             | :heavy_minus_sign:                   | N/A                                  |