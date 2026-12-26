# FourHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetySeven } from "@vercel/sdk/models/usereventpayload439nextteamroles.js";

let value: FourHundredAndNinetySeven = {
  remaining: 9124.57,
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `context`                                                    | [models.Context](../models/context.md)                       | :heavy_minus_sign:                                           | Absent on events predating the field; those were all logins. |
| `remaining`                                                  | *number*                                                     | :heavy_check_mark:                                           | N/A                                                          |