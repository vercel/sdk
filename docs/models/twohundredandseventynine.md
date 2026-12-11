# TwoHundredAndSeventyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndSeventyNine } from "@vercel/sdk/models/usereventpayload227actortype.js";

let value: TwoHundredAndSeventyNine = {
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
| `scope`                                                                  | [models.UserEventPayload279Scope](../models/usereventpayload279scope.md) | :heavy_minus_sign:                                                       | N/A                                                                      |
| `team`                                                                   | [models.UserEventPayload279Team](../models/usereventpayload279team.md)   | :heavy_check_mark:                                                       | N/A                                                                      |