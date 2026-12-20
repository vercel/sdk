# FiveHundredAndEightyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyTwo } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: FiveHundredAndEightyTwo = {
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
| `next`                               | *models.UserEventPayload582Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload582Previous* | :heavy_check_mark:                   | N/A                                  |