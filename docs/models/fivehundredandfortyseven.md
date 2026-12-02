# FiveHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortySeven } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFortySeven = {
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

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `cadence`                                                              | [models.Cadence](../models/cadence.md)                                 | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectIds`                                                           | *string*[]                                                             | :heavy_check_mark:                                                     | N/A                                                                    |
| `team`                                                                 | [models.UserEventPayload547Team](../models/usereventpayload547team.md) | :heavy_check_mark:                                                     | N/A                                                                    |