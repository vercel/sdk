# FiveHundredAndThirtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyEight } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndThirtyEight = {
  action: "cancel_plan",
  data: {
    planSlug: "v0_business",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload538Action](../models/usereventpayload538action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | *models.UserEventPayloadData*                                              | :heavy_check_mark:                                                         | N/A                                                                        |