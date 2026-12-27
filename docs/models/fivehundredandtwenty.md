# FiveHundredAndTwenty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwenty } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndTwenty = {
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
  rotationPolicy: {
    activationDelayHours: 52.41,
    intervalHours: 4163.19,
    revokePreviousAfterHours: 8872.4,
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