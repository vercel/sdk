# ThreeHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyFive } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndSixtyFive = {
  configVersion: "<value>",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `configChangeCount`                                                | *number*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `configChanges`                                                    | [models.PayloadConfigChanges](../models/payloadconfigchanges.md)[] | :heavy_minus_sign:                                                 | N/A                                                                |
| `configVersion`                                                    | *models.UserEventPayload365ConfigVersion*                          | :heavy_check_mark:                                                 | N/A                                                                |