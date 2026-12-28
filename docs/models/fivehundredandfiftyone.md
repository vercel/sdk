# FiveHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyOne } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndFiftyOne = {
  budget: {
    budgetItem: {
      createdAt: 9679.57,
      fixedBudget: 3435.34,
      id: "<id>",
      isActive: true,
      notifiedAt: [
        1447.08,
      ],
      previousSpend: [
        9732.83,
        8652.97,
        1519.95,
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
| `budget`                                                                   | [models.UserEventPayload551Budget](../models/usereventpayload551budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |