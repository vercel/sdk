# ThreeHundredAndThirtySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtySeven } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndThirtySeven = {
  locked: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  unlocked: [
    "<value 1>",
    "<value 2>",
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload337ActorType](../models/usereventpayload337actortype.md) | :heavy_minus_sign:                                                               | Set on AI Gateway console changes, whose principal is the system.                |
| `locked`                                                                         | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `unlocked`                                                                       | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |