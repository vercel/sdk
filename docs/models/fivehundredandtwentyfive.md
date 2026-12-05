# FiveHundredAndTwentyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyFive } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: FiveHundredAndTwentyFive = {
  action: "resume_plan",
  data: {
    planSlug: "v0_business",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload525Action](../models/usereventpayload525action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | [models.PayloadData](../models/payloaddata.md)                             | :heavy_check_mark:                                                         | N/A                                                                        |