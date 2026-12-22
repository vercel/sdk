# FortyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FortyFive } from "@vercel/sdk/models/usereventpayload18provider.js";

let value: FortyFive = {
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
| `project`                                                                  | [models.UserEventPayload45Project](../models/usereventpayload45project.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `team`                                                                     | [models.PayloadTeam](../models/payloadteam.md)                             | :heavy_check_mark:                                                         | N/A                                                                        |