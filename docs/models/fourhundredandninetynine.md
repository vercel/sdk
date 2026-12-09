# FourHundredAndNinetyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyNine } from "@vercel/sdk/models/usereventpayload473action.js";

let value: FourHundredAndNinetyNine = {
  store: {
    id: "<id>",
    type: "postgres",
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