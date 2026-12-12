# UserEventPayload529Budget

## Example Usage

```typescript
import { UserEventPayload529Budget } from "@vercel/sdk/models/usereventpayload484previous.js";

let value: UserEventPayload529Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |