# FiveHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinety } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndNinety = {
  billingConsent: "security-review-usage-billing-v1",
  source: "<value>",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `billingConsent`                                     | [models.BillingConsent](../models/billingconsent.md) | :heavy_check_mark:                                   | N/A                                                  |
| `source`                                             | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |