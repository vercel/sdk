# ThreeHundredAndFortyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortyNine } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndFortyNine = {
  virtualModelConfig: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `changedFields`                                                                            | [models.UserEventPayload349ChangedFields](../models/usereventpayload349changedfields.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `virtualModelConfig`                                                                       | [models.PayloadVirtualModelConfig](../models/payloadvirtualmodelconfig.md)                 | :heavy_check_mark:                                                                         | N/A                                                                                        |