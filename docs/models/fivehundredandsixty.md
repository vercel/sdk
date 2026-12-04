# FiveHundredAndSixty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixty } from "@vercel/sdk/models/fivehundredandtwentyfive.js";

let value: FiveHundredAndSixty = {
  next: {
    enabled: false,
    issuerUrls: [
      "<value 1>",
      "<value 2>",
    ],
  },
  previous: {
    enabled: false,
    issuerUrls: [
      "<value 1>",
    ],
  },
  scope: "team",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload560Next](../models/usereventpayload560next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload560Previous](../models/usereventpayload560previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload560Scope](../models/usereventpayload560scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |