# ThreeHundredAndFourteen

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFourteen } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: ThreeHundredAndFourteen = {
  accessPolicy: {
    id: "<id>",
  },
  member: {
    id: "<id>",
    kind: "team",
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `accessPolicy`                                                                         | [models.UserEventPayload314AccessPolicy](../models/usereventpayload314accesspolicy.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `member`                                                                               | [models.Member](../models/member.md)                                                   | :heavy_check_mark:                                                                     | N/A                                                                                    |