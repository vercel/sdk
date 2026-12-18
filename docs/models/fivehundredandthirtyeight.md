# FiveHundredAndThirtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyEight } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndThirtyEight = {
  budget: {
    budgetItem: {
      createdAt: 2097.36,
      fixedBudget: 4048.76,
      id: "<id>",
      isActive: true,
      notifiedAt: [
        4367.29,
      ],
      previousSpend: [
        4792.03,
        8575.38,
        3847.63,
      ],
      teamId: "<id>",
      type: "fixed",
    },
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload538Budget](../models/usereventpayload538budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |