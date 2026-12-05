# ThreeHundredAndTwentySix

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwentySix } from "@vercel/sdk/models/twohundredandseventysix.js";

let value: ThreeHundredAndTwentySix = {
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
| `store`                                                                  | [models.UserEventPayload326Store](../models/usereventpayload326store.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamId`                                                           | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `originTeamName`                                                         | *string*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |