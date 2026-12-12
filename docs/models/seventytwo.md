# SeventyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { SeventyTwo } from "@vercel/sdk/models/usereventjobpayload60provider.js";

let value: SeventyTwo = {
  name: "<value>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `name`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `newTeam`                                                                  | [models.UserEventPayload72NewTeam](../models/usereventpayload72newteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |
| `oldTeam`                                                                  | [models.UserEventPayload72OldTeam](../models/usereventpayload72oldteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |