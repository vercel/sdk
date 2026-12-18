# ThreeHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetySeven } from "@vercel/sdk/models/usereventpayload380configuration.js";

let value: ThreeHundredAndNinetySeven = {
  apiKey: {
    id: "<id>",
    name: "<value>",
    purpose: "<value>",
  },
  changedFields: [],
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `apiKey`                                                                   | [models.UserEventPayload397ApiKey](../models/usereventpayload397apikey.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `changedFields`                                                            | *string*[]                                                                 | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousName`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |