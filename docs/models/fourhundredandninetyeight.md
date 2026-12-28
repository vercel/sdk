# FourHundredAndNinetyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyEight } from "@vercel/sdk/models/usereventpayload441nextteamroles.js";

let value: FourHundredAndNinetyEight = {
  next: {
    enabled: false,
    totpVerified: true,
  },
  previous: {
    enabled: false,
    totpVerified: true,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `method`                                                                       | [models.PayloadMethod](../models/payloadmethod.md)                             | :heavy_minus_sign:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload498Next](../models/usereventpayload498next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload498Previous](../models/usereventpayload498previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |