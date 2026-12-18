# FiveHundredAndSeventyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyFour } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: FiveHundredAndSeventyFour = {
  next: {
    access: "limited",
    limit: "<value>",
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
| `next`                               | *models.UserEventPayload574Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload574Previous* | :heavy_check_mark:                   | N/A                                  |