# FiveHundredAndEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEight } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: FiveHundredAndEight = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  keyId: "<id>",
  revokePreviousAfterHours: 4465.28,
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