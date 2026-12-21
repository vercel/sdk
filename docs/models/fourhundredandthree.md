# FourHundredAndThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThree } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: FourHundredAndThree = {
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
| `apiKey`                                                                   | [models.UserEventPayload403ApiKey](../models/usereventpayload403apikey.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `changedFields`                                                            | *string*[]                                                                 | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousName`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |