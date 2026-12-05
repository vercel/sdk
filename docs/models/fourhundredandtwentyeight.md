# FourHundredAndTwentyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentyEight } from "@vercel/sdk/models/fourhundredandeight.js";

let value: FourHundredAndTwentyEight = {
  accessPolicy: {
    id: "<id>",
    name: "<value>",
  },
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `accessPolicy`                                                               | [models.PayloadAccessPolicy](../models/payloadaccesspolicy.md)               | :heavy_check_mark:                                                           | N/A                                                                          |
| `parentAccessPolicy`                                                         | [models.PayloadParentAccessPolicy](../models/payloadparentaccesspolicy.md)   | :heavy_minus_sign:                                                           | N/A                                                                          |
| `previousName`                                                               | *string*                                                                     | :heavy_minus_sign:                                                           | N/A                                                                          |
| `previousParentAccessPolicy`                                                 | [models.PreviousParentAccessPolicy](../models/previousparentaccesspolicy.md) | :heavy_minus_sign:                                                           | N/A                                                                          |