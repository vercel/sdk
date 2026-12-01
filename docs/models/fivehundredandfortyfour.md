# FiveHundredAndFortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyFour } from "@vercel/sdk/models/payloadoutcome.js";

let value: FiveHundredAndFortyFour = {
  configuration: {
    id: "<id>",
  },
  peering: {
    id: "<id>",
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
| `peering`                                                                                | [models.PayloadPeering](../models/payloadpeering.md)                                     | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `team`                                                                                   | [models.UserEventPayload544Team](../models/usereventpayload544team.md)                   | :heavy_check_mark:                                                                       | N/A                                                                                      |