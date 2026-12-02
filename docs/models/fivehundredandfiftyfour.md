# FiveHundredAndFiftyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyFour } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFiftyFour = {
  next: {
    access: "default",
  },
  previous: {
    access: "none",
  },
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `next`                               | *models.UserEventPayload554Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload554Previous* | :heavy_check_mark:                   | N/A                                  |