# FourHundredAndNinetyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyNine } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: FourHundredAndNinetyNine = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  keyId: "<id>",
  revokePreviousAfterHours: 6946.25,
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