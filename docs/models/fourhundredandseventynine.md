# FourHundredAndSeventyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSeventyNine } from "@vercel/sdk/models/usereventpayload451previous.js";

let value: FourHundredAndSeventyNine = {
  convertedFromTrial: true,
  invoiceId: "<id>",
  plan: "hobby",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `convertedFromTrial`                           | *boolean*                                      | :heavy_check_mark:                             | N/A                                            |
| `invoiceId`                                    | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `plan`                                         | [models.PayloadPlan](../models/payloadplan.md) | :heavy_check_mark:                             | N/A                                            |