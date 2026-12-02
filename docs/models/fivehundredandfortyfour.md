# FiveHundredAndFortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyFour } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFortyFour = {
  configuration: {
    id: "<id>",
  },
  peering: {
    accountId: "<id>",
    id: "<id>",
    region: "<value>",
    vpcId: "<id>",
  },
  team: {
    id: "<id>",
    name: "<value>",
  },
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `configuration`                                                                          | [models.UserEventPayload544Configuration](../models/usereventpayload544configuration.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `peering`                                                                                | [models.Peering](../models/peering.md)                                                   | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `team`                                                                                   | [models.UserEventPayload544Team](../models/usereventpayload544team.md)                   | :heavy_check_mark:                                                                       | N/A                                                                                      |