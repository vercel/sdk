# FiveHundredAndSeventyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyOne } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: FiveHundredAndSeventyOne = {
  next: {
    enabled: true,
  },
  previous: {
    enabled: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload571Next](../models/usereventpayload571next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload571Previous](../models/usereventpayload571previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |