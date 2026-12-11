# FiveHundred

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundred } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: FiveHundred = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  rotationPolicy: {
    activationDelayHours: 1975.16,
    intervalHours: 4622.63,
    revokePreviousAfterHours: 4897.88,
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