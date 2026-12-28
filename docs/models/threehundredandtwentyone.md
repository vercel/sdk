# ThreeHundredAndTwentyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndTwentyOne } from "@vercel/sdk/models/twohundredandfiftyeight.js";

let value: ThreeHundredAndTwentyOne = {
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