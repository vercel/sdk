# FourHundredAndNinetyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyThree } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: FourHundredAndNinetyThree = {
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
| `next`                                                                         | [models.UserEventPayload493Next](../models/usereventpayload493next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload493Previous](../models/usereventpayload493previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |