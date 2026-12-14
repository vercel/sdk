# FourHundredAndEightyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEightyFour } from "@vercel/sdk/models/usereventpayload414provider.js";

let value: FourHundredAndEightyFour = {
  next: {
    enabled: false,
    totpVerified: false,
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
| `next`                                                                         | [models.UserEventPayload484Next](../models/usereventpayload484next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload484Previous](../models/usereventpayload484previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |