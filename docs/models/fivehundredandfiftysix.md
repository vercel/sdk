# FiveHundredAndFiftySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftySix } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFiftySix = {
  next: {
    enabled: true,
    issuerUrls: [],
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
| `next`                                                                         | [models.UserEventPayload556Next](../models/usereventpayload556next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload556Previous](../models/usereventpayload556previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload556Scope](../models/usereventpayload556scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |