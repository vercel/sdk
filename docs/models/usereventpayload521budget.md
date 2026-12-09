# UserEventPayload521Budget

## Example Usage

```typescript
import { UserEventPayload521Budget } from "@vercel/sdk/models/usereventpayload473action.js";

let value: UserEventPayload521Budget = {
  budgetItem: {
    createdAt: 9900.26,
    fixedBudget: 2506.66,
    id: "<id>",
    isActive: true,
    notifiedAt: [],
    previousSpend: [
      1561.37,
      8714.05,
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