# FiveHundredAndSix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSix } from "@vercel/sdk/models/usereventpayload469action.js";

let value: FiveHundredAndSix = {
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
| `action`                                                                   | [models.UserEventPayload506Action](../models/usereventpayload506action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | *models.UserEventPayloadData*                                              | :heavy_check_mark:                                                         | N/A                                                                        |