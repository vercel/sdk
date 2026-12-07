# UserEventPayload516Budget

## Example Usage

```typescript
import { UserEventPayload516Budget } from "@vercel/sdk/models/usereventpayload468action.js";

let value: UserEventPayload516Budget = {
  budgetItem: {
    createdAt: 5758.17,
    fixedBudget: 8541.77,
    id: "<id>",
    isActive: true,
    notifiedAt: [],
    previousSpend: [
      2050.15,
      2509.52,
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