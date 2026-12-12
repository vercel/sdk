# FiveHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyFive } from "@vercel/sdk/models/fivehundredandfifty.js";

let value: FiveHundredAndSixtyFive = {
  billingConsent: "security-review-usage-billing-v1",
  source: "<value>",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `billingConsent`                                     | [models.BillingConsent](../models/billingconsent.md) | :heavy_check_mark:                                   | N/A                                                  |
| `source`                                             | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |