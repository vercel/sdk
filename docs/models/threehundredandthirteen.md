# ThreeHundredAndThirteen

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirteen } from "@vercel/sdk/models/twohundredandfiftytwo.js";

let value: ThreeHundredAndThirteen = {
  accessPolicy: {
    id: "<id>",
  },
  member: {
    id: "<id>",
    kind: "iam-access-group",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `accessPolicy`                                                                         | [models.UserEventPayload313AccessPolicy](../models/usereventpayload313accesspolicy.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `member`                                                                               | [models.Member](../models/member.md)                                                   | :heavy_check_mark:                                                                     | N/A                                                                                    |