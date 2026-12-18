# UserEventPayload538Budget

## Example Usage

```typescript
import { UserEventPayload538Budget } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: UserEventPayload538Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |