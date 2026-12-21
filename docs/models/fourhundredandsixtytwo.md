# FourHundredAndSixtyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixtyTwo } from "@vercel/sdk/models/payloadorganizationpermissions.js";

let value: FourHundredAndSixtyTwo = {
  certificateFingerprints: [],
  created: true,
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `connectionId`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload462ActorType](../models/usereventpayload462actortype.md) | :heavy_minus_sign:                                                               | N/A                                                                              |
| `certificateFingerprints`                                                        | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `activatedFromPending`                                                           | *true*                                                                           | :heavy_minus_sign:                                                               | The details went live from ones saved earlier and tested.                        |
| `attributeMappingChanged`                                                        | *true*                                                                           | :heavy_minus_sign:                                                               | N/A                                                                              |
| `attributeMappingOnly`                                                           | *true*                                                                           | :heavy_minus_sign:                                                               | Only the attribute mapping changed; the IdP and its URLs are kept.               |
| `created`                                                                        | *boolean*                                                                        | :heavy_check_mark:                                                               | N/A                                                                              |
| `previousCertificateFingerprints`                                                | *string*[]                                                                       | :heavy_minus_sign:                                                               | N/A                                                                              |
| `rebind`                                                                         | *true*                                                                           | :heavy_minus_sign:                                                               | The IdP or the user id rule changed, so members re-bind by email once.           |