# ThreeHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyFive } from "@vercel/sdk/models/usereventpayload346action.js";

let value: ThreeHundredAndSixtyFive = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 2111.32,
  },
};
```

## Fields

| Field                                      | Type                                       | Required                                   | Description                                |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| `perimeter`                                | [models.Perimeter](../models/perimeter.md) | :heavy_check_mark:                         | N/A                                        |