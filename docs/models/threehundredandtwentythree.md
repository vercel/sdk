# ThreeHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwentyThree } from "@vercel/sdk/models/previousparentaccesspolicy.js";

let value: ThreeHundredAndTwentyThree = {
  kind: "custom",
  previousKind: "vercel",
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `kind`                                                           | [models.UserEventPayloadKind](../models/usereventpayloadkind.md) | :heavy_check_mark:                                               | N/A                                                              |
| `previousKind`                                                   | [models.PreviousKind](../models/previouskind.md)                 | :heavy_check_mark:                                               | `null` when there was no config before: a set-up, not a switch.  |