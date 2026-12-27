# UserEventPayload551Budget

## Example Usage

```typescript
import { UserEventPayload551Budget } from "@vercel/sdk/models/projectids2.js";

let value: UserEventPayload551Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |