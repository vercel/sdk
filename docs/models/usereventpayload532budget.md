# UserEventPayload532Budget

## Example Usage

```typescript
import { UserEventPayload532Budget } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: UserEventPayload532Budget = {
  budgetItem: {
    createdAt: 2830.86,
    fixedBudget: 2279.66,
    id: "<id>",
    isActive: false,
    notifiedAt: [],
    previousSpend: [],
    teamId: "<id>",
    type: "fixed",
  },
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |