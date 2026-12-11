# UserEventPayload528Budget

## Example Usage

```typescript
import { UserEventPayload528Budget } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: UserEventPayload528Budget = {
  budgetItem: {
    createdAt: 2755.95,
    fixedBudget: 7161.34,
    id: "<id>",
    isActive: true,
    notifiedAt: [
      5243.4,
      2687.5,
    ],
    previousSpend: [
      5486.89,
      1156,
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