# FourHundredAndFiftySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFiftySix } from "@vercel/sdk/models/usereventpayload423prev.js";

let value: FourHundredAndFiftySix = {
  connectionId: "<id>",
  certificateFingerprints: [
    "<value 1>",
  ],
  liveCertificateFingerprints: [
    "<value 1>",
    "<value 2>",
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