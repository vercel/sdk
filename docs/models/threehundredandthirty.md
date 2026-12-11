# ThreeHundredAndThirty

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirty } from "@vercel/sdk/models/parentaccesspolicy.js";

let value: ThreeHundredAndThirty = {
  locked: [],
  unlocked: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `actorName`                                                                      | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `actorType`                                                                      | [models.UserEventPayload330ActorType](../models/usereventpayload330actortype.md) | :heavy_minus_sign:                                                               | Set on AI Gateway console changes, whose principal is the system.                |
| `locked`                                                                         | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `unlocked`                                                                       | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |