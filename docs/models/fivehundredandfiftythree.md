# FiveHundredAndFiftyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyThree } from "@vercel/sdk/models/payloadoutcome.js";

let value: FiveHundredAndFiftyThree = {
  next: {
    access: "none",
  },
  previous: {
    access: "none",
  },
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload553Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload553Previous* | :heavy_check_mark:                   | N/A                                  |