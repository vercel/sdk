# FiveHundredAndSixteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixteen } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndSixteen = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  keyId: "<id>",
  revokePreviousAfterHours: 1155.01,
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