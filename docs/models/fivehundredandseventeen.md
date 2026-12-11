# FiveHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventeen } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: FiveHundredAndSeventeen = {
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
| `action`                                                                   | [models.UserEventPayload517Action](../models/usereventpayload517action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | *models.UserEventPayloadData*                                              | :heavy_check_mark:                                                         | N/A                                                                        |