# FiveHundredAndTwentyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyFive } from "@vercel/sdk/models/usereventpayload469action.js";

let value: FiveHundredAndTwentyFive = {
  actionId: "<id>",
  groupId: "<id>",
  occurredAt: 4628.63,
  projectId: "<id>",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `actionId`                                         | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `detectionId`                                      | *string*                                           | :heavy_minus_sign:                                 | N/A                                                |
| `expiresAt`                                        | *number*                                           | :heavy_minus_sign:                                 | N/A                                                |
| `groupId`                                          | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `occurredAt`                                       | *number*                                           | :heavy_check_mark:                                 | N/A                                                |
| `projectId`                                        | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `rules`                                            | [models.PayloadRules](../models/payloadrules.md)[] | :heavy_minus_sign:                                 | N/A                                                |