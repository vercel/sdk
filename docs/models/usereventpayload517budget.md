# UserEventPayload517Budget

## Example Usage

```typescript
import { UserEventPayload517Budget } from "@vercel/sdk/models/usereventpayload469action.js";

let value: UserEventPayload517Budget = {
  budgetItem: {
    createdAt: 3434.25,
    fixedBudget: 345.93,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      2751.87,
      9028.58,
    ],
    previousSpend: [
      1991.3,
      3482.47,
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