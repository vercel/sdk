# FiveHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventeen } from "@vercel/sdk/models/fivehundredandnine.js";

let value: FiveHundredAndSeventeen = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  keyId: "<id>",
  revokePreviousAfterHours: 210.51,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `integrationId`            | *string*                   | :heavy_check_mark:         | N/A                        |
| `integrationName`          | *string*                   | :heavy_check_mark:         | N/A                        |
| `integrationSlug`          | *string*                   | :heavy_check_mark:         | N/A                        |
| `keyId`                    | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |