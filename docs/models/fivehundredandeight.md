# FiveHundredAndEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEight } from "@vercel/sdk/models/usereventpayload484previous.js";

let value: FiveHundredAndEight = {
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
| `store`                                                                  | [models.UserEventPayload508Store](../models/usereventpayload508store.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamId`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamName`                                                         | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |