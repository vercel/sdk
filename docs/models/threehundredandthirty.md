# ThreeHundredAndThirty

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirty } from "@vercel/sdk/models/usereventpayload312apikey.js";

let value: ThreeHundredAndThirty = {};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `failureMode`                                                    | [models.FailureMode](../models/failuremode.md)                   | :heavy_minus_sign:                                               | N/A                                                              |
| `mode`                                                           | [models.UserEventPayloadMode](../models/usereventpayloadmode.md) | :heavy_minus_sign:                                               | N/A                                                              |
| `rolloutPercent`                                                 | *number*                                                         | :heavy_minus_sign:                                               | N/A                                                              |
| `timeoutMs`                                                      | *number*                                                         | :heavy_minus_sign:                                               | N/A                                                              |