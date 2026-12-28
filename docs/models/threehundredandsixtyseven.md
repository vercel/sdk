# ThreeHundredAndSixtySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtySeven } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndSixtySeven = {
  configVersion: 4081.06,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `configChangeCount`                                                | *number*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `configChanges`                                                    | [models.PayloadConfigChanges](../models/payloadconfigchanges.md)[] | :heavy_minus_sign:                                                 | N/A                                                                |
| `configVersion`                                                    | *models.UserEventPayload367ConfigVersion*                          | :heavy_check_mark:                                                 | N/A                                                                |