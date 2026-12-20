# FiveHundredAndSixteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixteen } from "@vercel/sdk/models/fivehundredandfive.js";

let value: FiveHundredAndSixteen = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  rotationPolicy: {
    activationDelayHours: 9118.75,
    intervalHours: 3723.28,
    revokePreviousAfterHours: 1351.81,
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `integrationId`                                      | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `integrationName`                                    | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `integrationSlug`                                    | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `rotationPolicy`                                     | [models.RotationPolicy](../models/rotationpolicy.md) | :heavy_check_mark:                                   | N/A                                                  |