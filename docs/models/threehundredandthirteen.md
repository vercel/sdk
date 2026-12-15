# ThreeHundredAndThirteen

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirteen } from "@vercel/sdk/models/previousparentaccesspolicy.js";

let value: ThreeHundredAndThirteen = {
  autoRouter: {
    id: "<id>",
  },
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `autoRouter`                                               | [models.PayloadAutoRouter](../models/payloadautorouter.md) | :heavy_check_mark:                                         | N/A                                                        |
| `changedFields`                                            | [models.ChangedFields](../models/changedfields.md)[]       | :heavy_minus_sign:                                         | N/A                                                        |