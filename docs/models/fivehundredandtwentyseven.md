# FiveHundredAndTwentySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentySeven } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndTwentySeven = {
  action: "cancel_plan",
  data: {
    planSlug: "hobby",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload527Action](../models/usereventpayload527action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | *models.UserEventPayloadData*                                              | :heavy_check_mark:                                                         | N/A                                                                        |