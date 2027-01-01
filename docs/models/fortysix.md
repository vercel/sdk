# FortySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FortySix } from "@vercel/sdk/models/deployment.js";

let value: FortySix = {
  configuration: {
    id: "<id>",
  },
  project: {
    id: "<id>",
  },
  team: {
    id: "<id>",
    name: "<value>",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `buildsEnabled`                                                            | *boolean*                                                                  | :heavy_minus_sign:                                                         | N/A                                                                        |
| `configuration`                                                            | [models.PayloadConfiguration](../models/payloadconfiguration.md)           | :heavy_check_mark:                                                         | N/A                                                                        |
| `passive`                                                                  | *boolean*                                                                  | :heavy_minus_sign:                                                         | N/A                                                                        |
| `project`                                                                  | [models.UserEventPayload46Project](../models/usereventpayload46project.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `team`                                                                     | [models.PayloadTeam](../models/payloadteam.md)                             | :heavy_check_mark:                                                         | N/A                                                                        |