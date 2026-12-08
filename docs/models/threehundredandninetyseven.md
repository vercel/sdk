# ThreeHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetySeven } from "@vercel/sdk/models/usereventpayload347action.js";

let value: ThreeHundredAndNinetySeven = {
  previousRule: {
    email: "Treva24@gmail.com",
  },
  team: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `previousRule`                                                         | [models.PreviousRule](../models/previousrule.md)                       | :heavy_check_mark:                                                     | N/A                                                                    |
| `team`                                                                 | [models.UserEventPayload397Team](../models/usereventpayload397team.md) | :heavy_check_mark:                                                     | N/A                                                                    |