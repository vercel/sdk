# FiveHundredAndFortySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortySix } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFortySix = {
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
| `configuration`                                                                          | [models.UserEventPayload546Configuration](../models/usereventpayload546configuration.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `peering`                                                                                | [models.PayloadPeering](../models/payloadpeering.md)                                     | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `team`                                                                                   | [models.UserEventPayload546Team](../models/usereventpayload546team.md)                   | :heavy_check_mark:                                                                       | N/A                                                                                      |