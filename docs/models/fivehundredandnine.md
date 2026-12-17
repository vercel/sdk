# FiveHundredAndNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNine } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: FiveHundredAndNine = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  rotationPolicy: {
    activationDelayHours: 2453.5,
    intervalHours: 5247.86,
    revokePreviousAfterHours: 346.61,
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