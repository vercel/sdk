# ThreeHundredAndEightyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightyOne } from "@vercel/sdk/models/usereventpayload347action.js";

let value: ThreeHundredAndEightyOne = {
  accessGroup: {
    id: "<id>",
  },
  user: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `accessGroup`                                                                        | [models.UserEventPayload381AccessGroup](../models/usereventpayload381accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `directoryType`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `user`                                                                               | [models.UserEventPayloadUser](../models/usereventpayloaduser.md)                     | :heavy_check_mark:                                                                   | N/A                                                                                  |