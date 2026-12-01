# UserEventPayload424Budget

## Example Usage

```typescript
import { UserEventPayload424Budget } from "@vercel/sdk/models/threehundredandeightyeight.js";

let value: UserEventPayload424Budget = {
  budgetItem: {
    createdAt: 9936.03,
    fixedBudget: 4265.14,
    id: "<id>",
    isActive: true,
    notifiedAt: [],
    previousSpend: [
      5402.77,
      4552.71,
      411.49,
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