# FourHundredAndFortyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFortyThree } from "@vercel/sdk/models/payloadorganizationpermissions.js";

let value: FourHundredAndFortyThree = {
  next: {
    mode: "optional",
  },
  previous: {
    mode: "optional",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload443Next](../models/usereventpayload443next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload443Previous](../models/usereventpayload443previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |