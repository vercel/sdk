# OneHundredAndTwentyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndTwentyNine } from "@vercel/sdk/models/usereventpayloadchangedfields.js";

let value: OneHundredAndTwentyNine = {
  prevPurchasedAmount: 5420.57,
  project: {
    id: "<id>",
    name: "<value>",
  },
  purchasedAmount: 7508.37,
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `prevPurchasedAmount`                                                        | *number*                                                                     | :heavy_check_mark:                                                           | N/A                                                                          |
| `project`                                                                    | [models.UserEventPayload129Project](../models/usereventpayload129project.md) | :heavy_check_mark:                                                           | N/A                                                                          |
| `purchasedAmount`                                                            | *number*                                                                     | :heavy_check_mark:                                                           | N/A                                                                          |