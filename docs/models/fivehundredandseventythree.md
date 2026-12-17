# FiveHundredAndSeventyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyThree } from "@vercel/sdk/models/fivehundredandsixty.js";

let value: FiveHundredAndSeventyThree = {
  next: {
    access: "unlimited",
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
| `next`                               | *models.UserEventPayload573Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload573Previous* | :heavy_check_mark:                   | N/A                                  |