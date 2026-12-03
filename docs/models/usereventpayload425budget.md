# UserEventPayload425Budget

## Example Usage

```typescript
import { UserEventPayload425Budget } from "@vercel/sdk/models/threehundredandninety.js";

let value: UserEventPayload425Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |