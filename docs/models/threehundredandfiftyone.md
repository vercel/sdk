# ThreeHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyOne } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndFiftyOne = {
  virtualModelConfig: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `changedFields`                                                                            | [models.UserEventPayload351ChangedFields](../models/usereventpayload351changedfields.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `virtualModelConfig`                                                                       | [models.PayloadVirtualModelConfig](../models/payloadvirtualmodelconfig.md)                 | :heavy_check_mark:                                                                         | N/A                                                                                        |