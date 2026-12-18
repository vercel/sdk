# TwoHundredAndEightyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEightyTwo } from "@vercel/sdk/models/enabled.js";

let value: TwoHundredAndEightyTwo = {
  cadence: "weekly",
  projectIds: [],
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
| `scope`                                                                  | [models.UserEventPayload282Scope](../models/usereventpayload282scope.md) | :heavy_minus_sign:                                                       | N/A                                                                      |
| `team`                                                                   | [models.UserEventPayload282Team](../models/usereventpayload282team.md)   | :heavy_check_mark:                                                       | N/A                                                                      |