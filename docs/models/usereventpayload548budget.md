# UserEventPayload548Budget

## Example Usage

```typescript
import { UserEventPayload548Budget } from "@vercel/sdk/models/fivehundredandseven.js";

let value: UserEventPayload548Budget = {
  budgetItem: {
    createdAt: 2896.17,
    fixedBudget: 9758.66,
    id: "<id>",
    isActive: true,
    notifiedAt: [
      1370.3,
      6871.47,
    ],
    previousSpend: [
      2113.34,
      8564.39,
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