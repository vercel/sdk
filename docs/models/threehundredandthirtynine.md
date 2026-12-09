# ThreeHundredAndThirtyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtyNine } from "@vercel/sdk/models/usereventpayload287mode.js";

let value: ThreeHundredAndThirtyNine = {
  virtualModelConfig: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `changedFields`                                                                            | [models.UserEventPayload339ChangedFields](../models/usereventpayload339changedfields.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `virtualModelConfig`                                                                       | [models.PayloadVirtualModelConfig](../models/payloadvirtualmodelconfig.md)                 | :heavy_check_mark:                                                                         | N/A                                                                                        |