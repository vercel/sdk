# FiveHundredAndTwentyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyNine } from "@vercel/sdk/models/usereventpayload484previous.js";

let value: FiveHundredAndTwentyNine = {
  budget: {
    budgetItem: {
      createdAt: 9376.86,
      fixedBudget: 5553.09,
      id: "<id>",
      isActive: true,
      notifiedAt: [
        6969.87,
        1732.82,
        5248.4,
      ],
      previousSpend: [
        1050.28,
        3504.04,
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
| `budget`                                                                   | [models.UserEventPayload529Budget](../models/usereventpayload529budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |