# ThreeHundredAndThirtyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtyFour } from "@vercel/sdk/models/threehundredandeleven.js";

let value: ThreeHundredAndThirtyFour = {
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
| `actorType`                                                                      | [models.UserEventPayload334ActorType](../models/usereventpayload334actortype.md) | :heavy_minus_sign:                                                               | Set on AI Gateway console changes, whose principal is the system.                |
| `locked`                                                                         | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `unlocked`                                                                       | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |