# SeventyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { SeventyThree } from "@vercel/sdk/models/usereventjobpayload618deployhook.js";

let value: SeventyThree = {
  name: "<value>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `name`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `newTeam`                                                                  | [models.UserEventPayload73NewTeam](../models/usereventpayload73newteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |
| `oldTeam`                                                                  | [models.UserEventPayload73OldTeam](../models/usereventpayload73oldteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |