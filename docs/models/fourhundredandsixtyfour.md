# FourHundredAndSixtyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixtyFour } from "@vercel/sdk/models/usereventpayload439nextteamroles.js";

let value: FourHundredAndSixtyFour = {
  certificateFingerprints: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  connectionId: "<id>",
  created: true,
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `activatedFromPending`                                                 | *true*                                                                 | :heavy_minus_sign:                                                     | The details went live from ones saved earlier and tested.              |
| `attributeMappingChanged`                                              | *true*                                                                 | :heavy_minus_sign:                                                     | N/A                                                                    |
| `attributeMappingOnly`                                                 | *true*                                                                 | :heavy_minus_sign:                                                     | Only the attribute mapping changed; the IdP and its URLs are kept.     |
| `certificateFingerprints`                                              | *string*[]                                                             | :heavy_check_mark:                                                     | N/A                                                                    |
| `connectionId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `created`                                                              | *boolean*                                                              | :heavy_check_mark:                                                     | N/A                                                                    |
| `previousCertificateFingerprints`                                      | *string*[]                                                             | :heavy_minus_sign:                                                     | N/A                                                                    |
| `rebind`                                                               | *true*                                                                 | :heavy_minus_sign:                                                     | The IdP or the user id rule changed, so members re-bind by email once. |