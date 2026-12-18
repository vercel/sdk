# ThreeHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyOne } from "@vercel/sdk/models/usereventpayload312apikey.js";

let value: ThreeHundredAndFiftyOne = {
  next: {
    poolTier: "<value>",
  },
  previous: {
    poolTier: "<value>",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload351Next](../models/usereventpayload351next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload351Previous](../models/usereventpayload351previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |