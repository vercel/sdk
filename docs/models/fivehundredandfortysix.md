# FiveHundredAndFortySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortySix } from "@vercel/sdk/models/payloadoutcome.js";

let value: FiveHundredAndFortySix = {
  cadence: "weekly",
  projectIds: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  team: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `cadence`                                                              | [models.Cadence](../models/cadence.md)                                 | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectIds`                                                           | *string*[]                                                             | :heavy_check_mark:                                                     | N/A                                                                    |
| `team`                                                                 | [models.UserEventPayload546Team](../models/usereventpayload546team.md) | :heavy_check_mark:                                                     | N/A                                                                    |