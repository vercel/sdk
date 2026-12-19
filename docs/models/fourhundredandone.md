# FourHundredAndOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndOne } from "@vercel/sdk/models/threehundredandeightynine.js";

let value: FourHundredAndOne = {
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
| `accessGroup`                                                                        | [models.UserEventPayload401AccessGroup](../models/usereventpayload401accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `directoryType`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `user`                                                                               | [models.UserEventPayload401User](../models/usereventpayload401user.md)               | :heavy_check_mark:                                                                   | N/A                                                                                  |