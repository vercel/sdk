# FiveHundredAndNinetyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyOne } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndNinetyOne = {
  next: {
    enabled: false,
  },
  previous: {
    enabled: true,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload591Next](../models/usereventpayload591next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload591Previous](../models/usereventpayload591previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |