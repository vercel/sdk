# ThreeHundredAndTwelve

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwelve } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: ThreeHundredAndTwelve = {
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
| `changes`                                                                    | [models.Changes](../models/changes.md)                                       | :heavy_minus_sign:                                                           | N/A                                                                          |
| `parentAccessPolicy`                                                         | [models.PayloadParentAccessPolicy](../models/payloadparentaccesspolicy.md)   | :heavy_minus_sign:                                                           | N/A                                                                          |
| `previousName`                                                               | *string*                                                                     | :heavy_minus_sign:                                                           | N/A                                                                          |
| `previousParentAccessPolicy`                                                 | [models.PreviousParentAccessPolicy](../models/previousparentaccesspolicy.md) | :heavy_minus_sign:                                                           | N/A                                                                          |