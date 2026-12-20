# ThreeHundredAndSixtyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyThree } from "@vercel/sdk/models/threehundredandnineteen.js";

let value: ThreeHundredAndSixtyThree = {
  configVersion: "<value>",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `configChangeCount`                                                | *number*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `configChanges`                                                    | [models.PayloadConfigChanges](../models/payloadconfigchanges.md)[] | :heavy_minus_sign:                                                 | N/A                                                                |
| `configVersion`                                                    | *models.UserEventPayload363ConfigVersion*                          | :heavy_check_mark:                                                 | N/A                                                                |