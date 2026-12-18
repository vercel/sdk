# ThreeHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSeventeen } from "@vercel/sdk/models/usereventpayload312apikey.js";

let value: ThreeHundredAndSeventeen = {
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