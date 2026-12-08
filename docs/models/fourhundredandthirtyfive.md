# FourHundredAndThirtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThirtyFive } from "@vercel/sdk/models/threehundredandninetynine.js";

let value: FourHundredAndThirtyFive = {
  deliveryMode: "directed",
  originAccountId: "<id>",
  originAccountName: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  actorType: "admin",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `deliveryMode`                                                                   | [models.UserEventPayloadDeliveryMode](../models/usereventpayloaddeliverymode.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `destinationAccountId`                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `destinationAccountName`                                                         | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `originAccountId`                                                                | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `originAccountName`                                                              | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectId`                                                                      | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectName`                                                                    | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `requestedByUserId`                                                              | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload435ActorType](../models/usereventpayload435actortype.md) | :heavy_check_mark:                                                               | N/A                                                                              |