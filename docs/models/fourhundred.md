# FourHundred

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundred } from "@vercel/sdk/models/threehundredandeightyeight.js";

let value: FourHundred = {
  certificateFingerprints: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  connectionId: "<id>",
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `certificateFingerprints` | *string*[]                | :heavy_check_mark:        | N/A                       |
| `connectionId`            | *string*                  | :heavy_check_mark:        | N/A                       |