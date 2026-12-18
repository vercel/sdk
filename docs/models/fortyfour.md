# FortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FortyFour } from "@vercel/sdk/models/usereventactasreferenceskind.js";

let value: FortyFour = {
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
| `project`                                                                  | [models.UserEventPayload44Project](../models/usereventpayload44project.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `team`                                                                     | [models.PayloadTeam](../models/payloadteam.md)                             | :heavy_check_mark:                                                         | N/A                                                                        |