# FourHundredAndFortyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFortyOne } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: FourHundredAndFortyOne = {
  billingConsent: "security-review-usage-billing-v1",
  source: "<value>",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `billingConsent`                                     | [models.BillingConsent](../models/billingconsent.md) | :heavy_check_mark:                                   | N/A                                                  |
| `source`                                             | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |