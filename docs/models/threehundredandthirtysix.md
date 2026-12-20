# ThreeHundredAndThirtySix

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtySix } from "@vercel/sdk/models/threehundredandnineteen.js";

let value: ThreeHundredAndThirtySix = {
  locked: [],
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
| `actorType`                                                                      | [models.UserEventPayload336ActorType](../models/usereventpayload336actortype.md) | :heavy_minus_sign:                                                               | Set on AI Gateway console changes, whose principal is the system.                |
| `locked`                                                                         | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `unlocked`                                                                       | *string*[]                                                                       | :heavy_check_mark:                                                               | N/A                                                                              |