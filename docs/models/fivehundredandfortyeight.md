# FiveHundredAndFortyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyEight } from "@vercel/sdk/models/fivehundredandnine.js";

let value: FiveHundredAndFortyEight = {
  budgetId: "<id>",
  feature: "<value>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `blockedUntil`                                                                 | *number*                                                                       | :heavy_minus_sign:                                                             | When the pause would have ended on its own, in epoch milliseconds.             |
| `budgetId`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | The budget whose pause was lifted.                                             |
| `budgetScope`                                                                  | [models.UserEventPayloadBudgetScope](../models/usereventpayloadbudgetscope.md) | :heavy_minus_sign:                                                             | N/A                                                                            |
| `budgetScopeId`                                                                | *string*                                                                       | :heavy_minus_sign:                                                             | The budget's product id, such as `prod_…` or `workflow`.                       |
| `feature`                                                                      | *string*                                                                       | :heavy_check_mark:                                                             | The feature block that was paused, such as `sandbox`.                          |
| `productName`                                                                  | *string*                                                                       | :heavy_minus_sign:                                                             | Stored because Activity clients can't resolve product names.                   |