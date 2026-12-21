# TwoHundredAndEightyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEightyFive } from "@vercel/sdk/models/twohundredandfiftytwo.js";

let value: TwoHundredAndEightyFive = {
  next: {
    enabled: false,
    issuerUrls: [],
  },
  previous: {
    enabled: true,
    issuerUrls: [
      "<value 1>",
    ],
  },
  scope: "organization",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload285Next](../models/usereventpayload285next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload285Previous](../models/usereventpayload285previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload285Scope](../models/usereventpayload285scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |