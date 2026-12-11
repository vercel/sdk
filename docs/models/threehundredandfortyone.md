# ThreeHundredAndFortyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortyOne } from "@vercel/sdk/models/parentaccesspolicy.js";

let value: ThreeHundredAndFortyOne = {
  virtualModelConfig: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `changedFields`                                                                            | [models.UserEventPayload341ChangedFields](../models/usereventpayload341changedfields.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `virtualModelConfig`                                                                       | [models.PayloadVirtualModelConfig](../models/payloadvirtualmodelconfig.md)                 | :heavy_check_mark:                                                                         | N/A                                                                                        |