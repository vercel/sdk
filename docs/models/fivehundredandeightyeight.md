# FiveHundredAndEightyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyEight } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndEightyEight = {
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
| `next`                               | *models.UserEventPayload588Next*     | :heavy_check_mark:                   | N/A                                  |
| `previous`                           | *models.UserEventPayload588Previous* | :heavy_check_mark:                   | N/A                                  |