# ThreeHundredAndNinetySix

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetySix } from "@vercel/sdk/models/usereventpayload378configuration.js";

let value: ThreeHundredAndNinetySix = {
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
| `apiKey`                                                                   | [models.UserEventPayload396ApiKey](../models/usereventpayload396apikey.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `changedFields`                                                            | *string*[]                                                                 | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousName`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |