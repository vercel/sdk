# TwoHundredAndFortyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFortyFive } from "@vercel/sdk/models/usereventpayload196next.js";

let value: TwoHundredAndFortyFive = {
  entitlement: "<value>",
  user: {
    id: "<id>",
    username: "Orland.Von50",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `directoryType`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `entitlement`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `user`                                                                 | [models.UserEventPayload245User](../models/usereventpayload245user.md) | :heavy_check_mark:                                                     | N/A                                                                    |