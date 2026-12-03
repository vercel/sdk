# FourHundredAndTwentyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentyFive } from "@vercel/sdk/models/threehundredandninety.js";

let value: FourHundredAndTwentyFive = {
  budget: {
    budgetItem: {
      createdAt: 3761.65,
      fixedBudget: 1251.73,
      id: "<id>",
      isActive: false,
      notifiedAt: [
        7228.49,
        5821.19,
        7753.28,
      ],
      previousSpend: [
        9852.55,
        8609.67,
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
| `budget`                                                                   | [models.UserEventPayload425Budget](../models/usereventpayload425budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |