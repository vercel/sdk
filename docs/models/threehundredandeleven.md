# ThreeHundredAndEleven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEleven } from "@vercel/sdk/models/enabled.js";

let value: ThreeHundredAndEleven = {
  accessPolicy: {
    id: "<id>",
  },
  member: {
    id: "<id>",
    kind: "user",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `accessPolicy`                                                                         | [models.UserEventPayload311AccessPolicy](../models/usereventpayload311accesspolicy.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `member`                                                                               | [models.Member](../models/member.md)                                                   | :heavy_check_mark:                                                                     | N/A                                                                                    |