# UserEventPayload545Budget

## Example Usage

```typescript
import { UserEventPayload545Budget } from "@vercel/sdk/models/fivehundredandfour.js";

let value: UserEventPayload545Budget = {
  budgetItem: {
    createdAt: 319.99,
    fixedBudget: 8563.34,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      5255.7,
      7137.99,
      6934.55,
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