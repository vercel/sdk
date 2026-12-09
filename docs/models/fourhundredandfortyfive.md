# FourHundredAndFortyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFortyFive } from "@vercel/sdk/models/usereventpayloadnames.js";

let value: FourHundredAndFortyFive = {
  certificateFingerprints: [
    "<value 1>",
  ],
  connectionId: "<id>",
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `certificateFingerprints` | *string*[]                | :heavy_check_mark:        | N/A                       |
| `connectionId`            | *string*                  | :heavy_check_mark:        | N/A                       |