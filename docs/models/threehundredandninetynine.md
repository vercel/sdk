# ThreeHundredAndNinetyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyNine } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: ThreeHundredAndNinetyNine = {
  connectionId: "<id>",
  actorType: "admin",
  certificateFingerprints: [],
  created: false,
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `connectionId`                                                                   | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload399ActorType](../models/usereventpayload399actortype.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `certificateFingerprints`                                                        | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `attributeMappingChanged`                                                        | *true*                                                                           | :heavy_minus_sign:                                                               | N/A                                                                              |
| `attributeMappingOnly`                                                           | *true*                                                                           | :heavy_minus_sign:                                                               | Only the attribute mapping changed; the IdP and its URLs are kept.               |
| `created`                                                                        | *boolean*                                                                        | :heavy_check_mark:                                                               | N/A                                                                              |
| `previousCertificateFingerprints`                                                | *string*[]                                                                       | :heavy_minus_sign:                                                               | N/A                                                                              |
| `rebind`                                                                         | *true*                                                                           | :heavy_minus_sign:                                                               | The IdP or the user id rule changed, so members re-bind by email once.           |