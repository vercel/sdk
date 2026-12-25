# FourHundredAndThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThree } from "@vercel/sdk/models/usereventpayload392action.js";

let value: FourHundredAndThree = {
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
| `accessGroup`                                                                        | [models.UserEventPayload403AccessGroup](../models/usereventpayload403accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `directoryType`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `user`                                                                               | [models.UserEventPayload403User](../models/usereventpayload403user.md)               | :heavy_check_mark:                                                                   | N/A                                                                                  |