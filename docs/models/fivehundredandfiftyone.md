# FiveHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyOne } from "@vercel/sdk/models/fivehundredandtwentyfive.js";

let value: FiveHundredAndFiftyOne = {
  cadence: "weekly",
  projectIds: [
    "<value 1>",
  ],
  team: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `cadence`                                                                | [models.Cadence](../models/cadence.md)                                   | :heavy_check_mark:                                                       | N/A                                                                      |
| `projectIds`                                                             | *string*[]                                                               | :heavy_check_mark:                                                       | N/A                                                                      |
| `scope`                                                                  | [models.UserEventPayload551Scope](../models/usereventpayload551scope.md) | :heavy_minus_sign:                                                       | N/A                                                                      |
| `team`                                                                   | [models.UserEventPayload551Team](../models/usereventpayload551team.md)   | :heavy_check_mark:                                                       | N/A                                                                      |