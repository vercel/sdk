# ThreeHundredAndThirty

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirty } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndThirty = {
  enabled: true,
  mode: "enforce",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `enabled`                                                            | *boolean*                                                            | :heavy_check_mark:                                                   | N/A                                                                  |
| `mode`                                                               | [models.PayloadMode](../models/payloadmode.md)                       | :heavy_check_mark:                                                   | N/A                                                                  |
| `via`                                                                | [models.UserEventPayload330Via](../models/usereventpayload330via.md) | :heavy_minus_sign:                                                   | N/A                                                                  |