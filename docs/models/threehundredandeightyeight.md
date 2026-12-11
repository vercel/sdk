# ThreeHundredAndEightyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightyEight } from "@vercel/sdk/models/threehundredandsixtyeight.js";

let value: ThreeHundredAndEightyEight = {
  apiKey: {
    id: "<id>",
    name: "<value>",
    purpose: "<value>",
  },
  changedFields: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `apiKey`                                                                   | [models.UserEventPayload388ApiKey](../models/usereventpayload388apikey.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `changedFields`                                                            | *string*[]                                                                 | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousName`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |