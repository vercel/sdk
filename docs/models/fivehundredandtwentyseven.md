# FiveHundredAndTwentySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentySeven } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndTwentySeven = {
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
| `store`                                                                  | [models.UserEventPayload527Store](../models/usereventpayload527store.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamId`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamName`                                                         | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |