# OptionsDiscounts

Discounts for the initial purchase and recurring billing. Requires subscription_price_write.

## Example Usage

```typescript
import { OptionsDiscounts } from "@vercel/sdk/models/buycreditsop.js";

let value: OptionsDiscounts = {
  appliesTo: {
    productAliases: [],
    type: "items",
  },
  discount: {
    percentage: "<value>",
    type: "percentage",
  },
  duration: {
    type: "forever",
  },
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `appliesTo`                              | *models.OptionsAppliesTo*                | :heavy_check_mark:                       | N/A                                      |
| `discount`                               | [models.Discount](../models/discount.md) | :heavy_check_mark:                       | N/A                                      |
| `duration`                               | *models.OptionsDuration*                 | :heavy_check_mark:                       | N/A                                      |