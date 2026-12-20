# TwoHundredAndFortyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFortyThree } from "@vercel/sdk/models/oldpasswordprotection1.js";

let value: TwoHundredAndFortyThree = {
  entitlement: "<value>",
  user: {
    id: "<id>",
    username: "Jarrell.Hahn",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `directoryType`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `entitlement`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `user`                                                                 | [models.UserEventPayload243User](../models/usereventpayload243user.md) | :heavy_check_mark:                                                     | N/A                                                                    |