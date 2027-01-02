# SeventyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { SeventyFive } from "@vercel/sdk/models/usereventjobpayload6311provider.js";

let value: SeventyFive = {
  name: "<value>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `name`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `newTeam`                                                                  | [models.UserEventPayload75NewTeam](../models/usereventpayload75newteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |
| `oldTeam`                                                                  | [models.UserEventPayload75OldTeam](../models/usereventpayload75oldteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |