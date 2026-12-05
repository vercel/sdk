# FiveHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyOne } from "@vercel/sdk/models/webhooks.js";

let value: FiveHundredAndFiftyOne = {
  next: {
    access: "unlimited",
  },
  previous: {
    access: "none",
  },
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload551Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload551Previous* | :heavy_check_mark:                   | N/A                                  |