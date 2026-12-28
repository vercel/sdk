# ThreeHundredAndFortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortyFour } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndFortyFour = {
  router: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `changedFields`                                                    | [models.PayloadChangedFields](../models/payloadchangedfields.md)[] | :heavy_minus_sign:                                                 | N/A                                                                |
| `router`                                                           | [models.PayloadRouter](../models/payloadrouter.md)                 | :heavy_check_mark:                                                 | N/A                                                                |