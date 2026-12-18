# FourHundredAndEightyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEightyEight } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: FourHundredAndEightyEight = {
  next: {
    enabled: false,
    totpVerified: true,
  },
  previous: {
    enabled: true,
    totpVerified: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `method`                                                                       | [models.PayloadMethod](../models/payloadmethod.md)                             | :heavy_minus_sign:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload488Next](../models/usereventpayload488next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload488Previous](../models/usereventpayload488previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |