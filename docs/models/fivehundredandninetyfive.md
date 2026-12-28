# FiveHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyFive } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndNinetyFive = {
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
| `next`                                                                         | [models.UserEventPayload595Next](../models/usereventpayload595next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload595Previous](../models/usereventpayload595previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |