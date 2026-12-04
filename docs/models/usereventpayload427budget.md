# UserEventPayload427Budget

## Example Usage

```typescript
import { UserEventPayload427Budget } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: UserEventPayload427Budget = {
  budgetItem: {
    createdAt: 3817.1,
    fixedBudget: 8223.07,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      8649.92,
      1781.99,
    ],
    previousSpend: [
      4289.9,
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