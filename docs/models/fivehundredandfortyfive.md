# FiveHundredAndFortyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyFive } from "@vercel/sdk/models/fivehundredandfour.js";

let value: FiveHundredAndFortyFive = {
  budget: {
    budgetItem: {
      createdAt: 319.99,
      fixedBudget: 8563.34,
      id: "<id>",
      isActive: false,
      notifiedAt: [
        5255.7,
        7137.99,
        6934.55,
      ],
      previousSpend: [],
      teamId: "<id>",
      type: "fixed",
    },
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload545Budget](../models/usereventpayload545budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |