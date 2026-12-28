# FiveHundredAndTwentySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentySix } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndTwentySix = {
  store: {
    id: "<id>",
    type: "edge-config",
  },
  destinationTeamId: "<id>",
  destinationTeamName: "<value>",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `store`                                                            | [models.UserEventPayloadStore](../models/usereventpayloadstore.md) | :heavy_check_mark:                                                 | N/A                                                                |
| `destinationTeamId`                                                | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `destinationTeamName`                                              | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |