# FourHundredAndFiftyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFiftyTwo } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: FourHundredAndFiftyTwo = {
  deliveryMode: "link",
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
| `actorType`                                                                      | [models.UserEventPayload452ActorType](../models/usereventpayload452actortype.md) | :heavy_check_mark:                                                               | N/A                                                                              |