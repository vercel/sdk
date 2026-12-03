# FiveHundredAndFortyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyEight } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFortyEight = {
  cadence: "weekly",
  projectIds: [
    "<value 1>",
    "<value 2>",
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
| `scope`                                                                  | [models.UserEventPayload548Scope](../models/usereventpayload548scope.md) | :heavy_minus_sign:                                                       | N/A                                                                      |
| `team`                                                                   | [models.UserEventPayload548Team](../models/usereventpayload548team.md)   | :heavy_check_mark:                                                       | N/A                                                                      |