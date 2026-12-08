# ThreeHundredAndSeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSeven } from "@vercel/sdk/models/twohundredandseventyseven.js";

let value: ThreeHundredAndSeven = {
  accessPolicy: {
    id: "<id>",
    name: "<value>",
  },
  member: {
    id: "<id>",
    kind: "project",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `accessPolicy`                                                                         | [models.UserEventPayload307AccessPolicy](../models/usereventpayload307accesspolicy.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `member`                                                                               | [models.Member](../models/member.md)                                                   | :heavy_check_mark:                                                                     | N/A                                                                                    |