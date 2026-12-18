# FiveHundredAndTen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTen } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndTen = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  rotationPolicy: {
    activationDelayHours: 5468.49,
    intervalHours: 2664.74,
    revokePreviousAfterHours: 3408.98,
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