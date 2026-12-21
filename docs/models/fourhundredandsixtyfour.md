# FourHundredAndSixtyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixtyFour } from "@vercel/sdk/models/payloadorganizationpermissions.js";

let value: FourHundredAndSixtyFour = {
  connectionId: "<id>",
  certificateFingerprints: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  liveCertificateFingerprints: [
    "<value 1>",
  ],
};
```

## Fields

| Field                         | Type                          | Required                      | Description                   |
| ----------------------------- | ----------------------------- | ----------------------------- | ----------------------------- |
| `connectionId`                | *string*                      | :heavy_check_mark:            | N/A                           |
| `certificateFingerprints`     | *string*[]                    | :heavy_check_mark:            | N/A                           |
| `attributeMappingChanged`     | *true*                        | :heavy_minus_sign:            | N/A                           |
| `attributeMappingOnly`        | *true*                        | :heavy_minus_sign:            | N/A                           |
| `liveCertificateFingerprints` | *string*[]                    | :heavy_check_mark:            | N/A                           |