# Discount

## Example Usage

```typescript
import { Discount } from "@vercel/sdk/models/buycreditsop.js";

let value: Discount = {
  percentage: "<value>",
  type: "percentage",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `percentage`                                                                     | *string*                                                                         | :heavy_check_mark:                                                               | The percentage reduction, from 0 to 100                                          |
| `type`                                                                           | [models.BuyCreditsOptionsBillingType](../models/buycreditsoptionsbillingtype.md) | :heavy_check_mark:                                                               | N/A                                                                              |