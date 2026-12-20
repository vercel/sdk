# UserEventPayload546Budget

## Example Usage

```typescript
import { UserEventPayload546Budget } from "@vercel/sdk/models/fivehundredandfive.js";

let value: UserEventPayload546Budget = {
  budgetItem: {
    createdAt: 6559.38,
    fixedBudget: 7911.12,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      7016.43,
      3932.22,
      2772.78,
    ],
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