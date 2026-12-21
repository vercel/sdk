# FourHundredAndTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwo } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: FourHundredAndTwo = {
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
| `accessGroup`                                                                        | [models.UserEventPayload402AccessGroup](../models/usereventpayload402accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `directoryType`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `user`                                                                               | [models.UserEventPayload402User](../models/usereventpayload402user.md)               | :heavy_check_mark:                                                                   | N/A                                                                                  |