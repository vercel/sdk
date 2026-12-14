# FourHundredAndFortySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFortySix } from "@vercel/sdk/models/usereventpayload414provider.js";

let value: FourHundredAndFortySix = {
  certificateFingerprints: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  created: false,
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `connectionId`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload446ActorType](../models/usereventpayload446actortype.md) | :heavy_minus_sign:                                                               | N/A                                                                              |
| `certificateFingerprints`                                                        | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `activatedFromPending`                                                           | *true*                                                                           | :heavy_minus_sign:                                                               | The details went live from ones saved earlier and tested.                        |
| `attributeMappingChanged`                                                        | *true*                                                                           | :heavy_minus_sign:                                                               | N/A                                                                              |
| `attributeMappingOnly`                                                           | *true*                                                                           | :heavy_minus_sign:                                                               | Only the attribute mapping changed; the IdP and its URLs are kept.               |
| `created`                                                                        | *boolean*                                                                        | :heavy_check_mark:                                                               | N/A                                                                              |
| `previousCertificateFingerprints`                                                | *string*[]                                                                       | :heavy_minus_sign:                                                               | N/A                                                                              |
| `rebind`                                                                         | *true*                                                                           | :heavy_minus_sign:                                                               | The IdP or the user id rule changed, so members re-bind by email once.           |