# ThreeHundredAndSixtyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyFour } from "@vercel/sdk/models/payloadpreviousbudget.js";

let value: ThreeHundredAndSixtyFour = {
  configVersion: 9052.14,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `configChangeCount`                                                | *number*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `configChanges`                                                    | [models.PayloadConfigChanges](../models/payloadconfigchanges.md)[] | :heavy_minus_sign:                                                 | N/A                                                                |
| `configVersion`                                                    | *models.UserEventPayload364ConfigVersion*                          | :heavy_check_mark:                                                 | N/A                                                                |