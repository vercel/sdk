# FiveHundredAndTwentySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentySix } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: FiveHundredAndTwentySix = {
  action: "cancel_plan",
  data: {
    planSlug: "v0_teams",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload526Action](../models/usereventpayload526action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | *models.UserEventPayloadData*                                              | :heavy_check_mark:                                                         | N/A                                                                        |