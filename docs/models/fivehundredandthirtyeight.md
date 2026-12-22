# FiveHundredAndThirtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyEight } from "@vercel/sdk/models/fivehundredandnine.js";

let value: FiveHundredAndThirtyEight = {
  action: "mutate",
  data: {},
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `subscriptionId`                                                           | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `action`                                                                   | [models.UserEventPayload538Action](../models/usereventpayload538action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `data`                                                                     | Record<string, *any*>                                                      | :heavy_check_mark:                                                         | N/A                                                                        |