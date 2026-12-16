# FiveHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyFive } from "@vercel/sdk/models/fivehundredandfiftytwo.js";

let value: FiveHundredAndSixtyFive = {
  next: {
    access: "none",
  },
  previous: {
    access: "limited",
    limit: "<value>",
  },
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload565Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload565Previous* | :heavy_check_mark:                   | N/A                                  |