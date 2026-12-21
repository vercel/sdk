# FiveHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyThree } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndTwentyThree = {
  store: {
    id: "<id>",
    type: "blob",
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