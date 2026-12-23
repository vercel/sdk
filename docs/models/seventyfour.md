# SeventyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { SeventyFour } from "@vercel/sdk/models/usereventjobpayload629commitverification.js";

let value: SeventyFour = {
  name: "<value>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `name`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `newTeam`                                                                  | [models.UserEventPayload74NewTeam](../models/usereventpayload74newteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |
| `oldTeam`                                                                  | [models.UserEventPayload74OldTeam](../models/usereventpayload74oldteam.md) | :heavy_minus_sign:                                                         | N/A                                                                        |