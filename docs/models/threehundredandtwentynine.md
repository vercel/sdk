# ThreeHundredAndTwentyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwentyNine } from "@vercel/sdk/models/usereventpayloadappliesto.js";

let value: ThreeHundredAndTwentyNine = {
  enabled: true,
  mode: "enforce",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `enabled`                                                            | *boolean*                                                            | :heavy_check_mark:                                                   | N/A                                                                  |
| `mode`                                                               | [models.PayloadMode](../models/payloadmode.md)                       | :heavy_check_mark:                                                   | N/A                                                                  |
| `via`                                                                | [models.UserEventPayload329Via](../models/usereventpayload329via.md) | :heavy_minus_sign:                                                   | N/A                                                                  |