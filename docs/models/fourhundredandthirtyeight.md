# FourHundredAndThirtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThirtyEight } from "@vercel/sdk/models/threehundredandninetyeight.js";

let value: FourHundredAndThirtyEight = {
  certificateFingerprints: [
    "<value 1>",
  ],
  connectionId: "<id>",
  created: false,
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `attributeMappingChanged`                                              | *true*                                                                 | :heavy_minus_sign:                                                     | N/A                                                                    |
| `attributeMappingOnly`                                                 | *true*                                                                 | :heavy_minus_sign:                                                     | Only the attribute mapping changed; the IdP and its URLs are kept.     |
| `certificateFingerprints`                                              | *string*[]                                                             | :heavy_check_mark:                                                     | N/A                                                                    |
| `connectionId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `created`                                                              | *boolean*                                                              | :heavy_check_mark:                                                     | N/A                                                                    |
| `previousCertificateFingerprints`                                      | *string*[]                                                             | :heavy_minus_sign:                                                     | N/A                                                                    |
| `rebind`                                                               | *true*                                                                 | :heavy_minus_sign:                                                     | The IdP or the user id rule changed, so members re-bind by email once. |