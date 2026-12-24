# ThreeHundredAndTwentyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwentyEight } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndTwentyEight = {
  enabled: true,
  mode: "enforce",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `enabled`                                                            | *boolean*                                                            | :heavy_check_mark:                                                   | N/A                                                                  |
| `mode`                                                               | [models.PayloadMode](../models/payloadmode.md)                       | :heavy_check_mark:                                                   | N/A                                                                  |
| `via`                                                                | [models.UserEventPayload328Via](../models/usereventpayload328via.md) | :heavy_minus_sign:                                                   | N/A                                                                  |