# FiveHundredAndFiftyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyFour } from "@vercel/sdk/models/fivehundredandfive.js";

let value: FiveHundredAndFiftyFour = {
  actionId: "<id>",
  groupId: "<id>",
  occurredAt: 906.97,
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