# FiveHundredAndSeventy

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventy } from "@vercel/sdk/models/fivehundredandfifty.js";

let value: FiveHundredAndSeventy = {
  next: {
    enabled: false,
  },
  previous: {
    enabled: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload570Next](../models/usereventpayload570next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload570Previous](../models/usereventpayload570previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |