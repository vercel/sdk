# FourHundredAndTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwo } from "@vercel/sdk/models/threehundredandeightynine.js";

let value: FourHundredAndTwo = {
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
| `apiKey`                                                                   | [models.UserEventPayload402ApiKey](../models/usereventpayload402apikey.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `changedFields`                                                            | *string*[]                                                                 | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousName`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |