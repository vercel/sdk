# ThreeHundredAndThirtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtyFive } from "@vercel/sdk/models/usereventpayload312apikey.js";

let value: ThreeHundredAndThirtyFive = {
  locked: [],
  unlocked: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload335ActorType](../models/usereventpayload335actortype.md) | :heavy_minus_sign:                                                               | Set on AI Gateway console changes, whose principal is the system.                |
| `locked`                                                                         | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `unlocked`                                                                       | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |