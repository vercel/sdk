# FourHundredAndSeventyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSeventyFour } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: FourHundredAndSeventyFour = {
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
| `accessGroup`                                                                        | [models.UserEventPayload474AccessGroup](../models/usereventpayload474accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `directoryType`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `user`                                                                               | [models.UserEventPayloadUser](../models/usereventpayloaduser.md)                     | :heavy_check_mark:                                                                   | N/A                                                                                  |