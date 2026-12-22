# FiveHundredAndFortyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyNine } from "@vercel/sdk/models/fivehundredandnine.js";

let value: FiveHundredAndFortyNine = {
  budget: {
    budgetItem: {
      createdAt: 8737.7,
      fixedBudget: 6486.88,
      id: "<id>",
      isActive: true,
      notifiedAt: [],
      previousSpend: [
        8768.88,
        3731.72,
        4957.43,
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
| `budget`                                                                   | [models.UserEventPayload549Budget](../models/usereventpayload549budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |