# TwoHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFortySeven } from "@vercel/sdk/models/usereventpayload198next.js";

let value: TwoHundredAndFortySeven = {
  entitlement: "<value>",
  user: {
    id: "<id>",
    username: "Easter.Rosenbaum",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `directoryType`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `entitlement`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `user`                                                                 | [models.UserEventPayload247User](../models/usereventpayload247user.md) | :heavy_check_mark:                                                     | N/A                                                                    |