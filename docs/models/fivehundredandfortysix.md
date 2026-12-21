# FiveHundredAndFortySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortySix } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndFortySix = {
  blockedUntil: 5696.87,
  budgetId: "<id>",
  feature: "<value>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `blockedUntil`                                                         | *number*                                                               | :heavy_check_mark:                                                     | When the pause ends unless the team resumes it, in epoch milliseconds. |
| `budgetId`                                                             | *string*                                                               | :heavy_check_mark:                                                     | The budget that paused the product.                                    |
| `budgetScope`                                                          | [models.PayloadBudgetScope](../models/payloadbudgetscope.md)           | :heavy_minus_sign:                                                     | N/A                                                                    |
| `budgetScopeId`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | The budget's product group slug.                                       |
| `feature`                                                              | *string*                                                               | :heavy_check_mark:                                                     | The feature block that holds the pause, such as `sandbox`.             |
| `productName`                                                          | *string*                                                               | :heavy_minus_sign:                                                     | Stored because Activity clients can't resolve product names.           |