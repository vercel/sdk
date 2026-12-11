# FiveHundredAndSeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeven } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: FiveHundredAndSeven = {
  store: {
    id: "<id>",
    type: "blob",
  },
  originTeamId: "<id>",
  originTeamName: "<value>",
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `store`                                                                  | [models.UserEventPayload507Store](../models/usereventpayload507store.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamId`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamName`                                                         | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |