# FiveHundredAndThirtySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtySeven } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndThirtySeven = {
  action: "mutate",
  data: {},
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload537Action](../models/usereventpayload537action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | Record<string, *any*>                                                      | :heavy_check_mark:                                                         | N/A                                                                        |