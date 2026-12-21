# FiveHundredAndTwentyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyTwo } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndTwentyTwo = {
  store: {
    id: "<id>",
    type: "redis",
  },
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `store`                                          | [models.PayloadStore](../models/payloadstore.md) | :heavy_check_mark:                               | N/A                                              |