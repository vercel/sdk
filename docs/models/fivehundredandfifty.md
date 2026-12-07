# FiveHundredAndFifty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFifty } from "@vercel/sdk/models/fivehundredandthirtyone.js";

let value: FiveHundredAndFifty = {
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
| `next`                               | *models.UserEventPayload550Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload550Previous* | :heavy_check_mark:                   | N/A                                  |