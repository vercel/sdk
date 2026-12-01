# FiveHundredAndFiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyFive } from "@vercel/sdk/models/payloadoutcome.js";

let value: FiveHundredAndFiftyFive = {
  next: {
    enabled: false,
    issuerUrls: [
      "<value 1>",
    ],
  },
  previous: {
    enabled: false,
    issuerUrls: [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
  },
  scope: "organization",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload555Next](../models/usereventpayload555next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload555Previous](../models/usereventpayload555previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload555Scope](../models/usereventpayload555scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |