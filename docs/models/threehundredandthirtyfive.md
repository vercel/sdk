# ThreeHundredAndThirtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtyFive } from "@vercel/sdk/models/parentaccesspolicy.js";

let value: ThreeHundredAndThirtyFive = {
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