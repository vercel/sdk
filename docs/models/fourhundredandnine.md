# FourHundredAndNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNine } from "@vercel/sdk/models/fourhundredandeight.js";

let value: FourHundredAndNine = {
  cadence: "monthly",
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
| `scope`                                                                  | [models.UserEventPayload409Scope](../models/usereventpayload409scope.md) | :heavy_minus_sign:                                                       | N/A                                                                      |
| `team`                                                                   | [models.UserEventPayload409Team](../models/usereventpayload409team.md)   | :heavy_check_mark:                                                       | N/A                                                                      |