# ThreeHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFortySeven } from "@vercel/sdk/models/usereventpayload332next.js";

let value: ThreeHundredAndFortySeven = {
  entitlement: "<value>",
  user: {
    id: "<id>",
    username: "Shawn2",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `entitlement`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `user`                                                                 | [models.UserEventPayload347User](../models/usereventpayload347user.md) | :heavy_check_mark:                                                     | N/A                                                                    |