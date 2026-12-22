# UserEventPayload549Budget

## Example Usage

```typescript
import { UserEventPayload549Budget } from "@vercel/sdk/models/fivehundredandnine.js";

let value: UserEventPayload549Budget = {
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
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `budgetItem`                                                            | [models.BudgetItem](../models/budgetitem.md)                            | :heavy_check_mark:                                                      | Represents a budget for tracking and notifying teams on their spending. |