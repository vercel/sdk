# ThreeHundredAndFortyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortyTwo } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndFortyTwo = {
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