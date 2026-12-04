# FiveHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyThree } from "@vercel/sdk/models/fourhundredandfiftyfour.js";

let value: FiveHundredAndTwentyThree = {
  next: {
    enabled: true,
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
| `next`                                                                         | [models.UserEventPayload523Next](../models/usereventpayload523next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload523Previous](../models/usereventpayload523previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |