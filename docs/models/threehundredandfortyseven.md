# ThreeHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortySeven } from "@vercel/sdk/models/usereventpayload312apikey.js";

let value: ThreeHundredAndFortySeven = {
  virtualModelConfig: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `changedFields`                                                                            | [models.UserEventPayload347ChangedFields](../models/usereventpayload347changedfields.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `virtualModelConfig`                                                                       | [models.PayloadVirtualModelConfig](../models/payloadvirtualmodelconfig.md)                 | :heavy_check_mark:                                                                         | N/A                                                                                        |