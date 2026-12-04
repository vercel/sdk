# FourHundredAndEightyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEightyFour } from "@vercel/sdk/models/fourhundredandfiftyfour.js";

let value: FourHundredAndEightyFour = {
  actorId: "<id>",
  actorType: "admin",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `name`                                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorId`                                                                        | *string*                                                                         | :heavy_check_mark:                                                               | Okta user id.                                                                    |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload484ActorType](../models/usereventpayload484actortype.md) | :heavy_check_mark:                                                               | N/A                                                                              |