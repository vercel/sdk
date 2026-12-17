# UserEventPayload537Budget

## Example Usage

```typescript
import { UserEventPayload537Budget } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: UserEventPayload537Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |