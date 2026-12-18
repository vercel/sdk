# FourHundredAndFiftySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFiftySeven } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: FourHundredAndFiftySeven = {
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