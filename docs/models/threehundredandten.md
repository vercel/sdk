# ThreeHundredAndTen

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTen } from "@vercel/sdk/models/payloadenvironment.js";

let value: ThreeHundredAndTen = {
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
| `accessPolicy`                                                                         | [models.UserEventPayload310AccessPolicy](../models/usereventpayload310accesspolicy.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `member`                                                                               | [models.Member](../models/member.md)                                                   | :heavy_check_mark:                                                                     | N/A                                                                                    |