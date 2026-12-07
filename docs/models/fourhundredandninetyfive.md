# FourHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyFive } from "@vercel/sdk/models/usereventpayload468action.js";

let value: FourHundredAndNinetyFive = {
  store: {
    id: "<id>",
    type: "integration",
  },
  originTeamId: "<id>",
  originTeamName: "<value>",
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `store`                                                                  | [models.UserEventPayload495Store](../models/usereventpayload495store.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamId`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamName`                                                         | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |