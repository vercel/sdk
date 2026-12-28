# FiveHundredAndNineteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNineteen } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndNineteen = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  keyId: "<id>",
  revokePreviousAfterHours: 5843.42,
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