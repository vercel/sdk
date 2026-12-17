# FiveHundredAndThirtySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtySeven } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: FiveHundredAndThirtySeven = {
  budget: {
    budgetItem: {
      createdAt: 33.22,
      fixedBudget: 3612.57,
      id: "<id>",
      isActive: true,
      notifiedAt: [
        5346.29,
        6898,
      ],
      previousSpend: [
        6474.33,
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
| `budget`                                                                   | [models.UserEventPayload537Budget](../models/usereventpayload537budget.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |