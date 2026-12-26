# FourHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixtyFive } from "@vercel/sdk/models/usereventpayload439nextteamroles.js";

let value: FourHundredAndSixtyFive = {
  connectionId: "<id>",
  certificateFingerprints: [],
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