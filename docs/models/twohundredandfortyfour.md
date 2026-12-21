# TwoHundredAndFortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFortyFour } from "@vercel/sdk/models/oldpasswordprotection2.js";

let value: TwoHundredAndFortyFour = {
  entitlement: "<value>",
  user: {
    id: "<id>",
    username: "Horace25",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `directoryType`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `entitlement`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `user`                                                                 | [models.UserEventPayload244User](../models/usereventpayload244user.md) | :heavy_check_mark:                                                     | N/A                                                                    |