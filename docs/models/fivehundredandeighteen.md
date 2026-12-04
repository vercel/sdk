# FiveHundredAndEighteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighteen } from "@vercel/sdk/models/fourhundredandfiftyfour.js";

let value: FiveHundredAndEighteen = {
  next: {
    enabled: false,
    totpVerified: false,
  },
  previous: {
    enabled: false,
    totpVerified: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `method`                                                                       | [models.PayloadMethod](../models/payloadmethod.md)                             | :heavy_minus_sign:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload518Next](../models/usereventpayload518next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload518Previous](../models/usereventpayload518previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |