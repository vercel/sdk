# FourHundredAndFiftyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFiftyEight } from "@vercel/sdk/models/payloadorganizationpermissions.js";

let value: FourHundredAndFiftyEight = {
  deliveryMode: "directed",
  originAccountId: "<id>",
  originAccountName: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  expiresAt: "1758838793960",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `deliveryMode`                                                 | [models.PayloadDeliveryMode](../models/payloaddeliverymode.md) | :heavy_check_mark:                                             | N/A                                                            |
| `destinationAccountId`                                         | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |
| `destinationAccountName`                                       | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |
| `originAccountId`                                              | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `originAccountName`                                            | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `projectId`                                                    | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `projectName`                                                  | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `requestedByUserId`                                            | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |
| `expiresAt`                                                    | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |