# FiveHundredAndEighteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighteen } from "@vercel/sdk/models/usereventpayload469action.js";

let value: FiveHundredAndEighteen = {
  budget: {
    createdAt: 8153.31,
    fixedBudget: 7034.61,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      446.84,
      5872.71,
      4047.33,
    ],
    previousSpend: [
      4093.34,
    ],
    teamId: "<id>",
    type: "fixed",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload518Budget](../models/usereventpayload518budget.md) | :heavy_check_mark:                                                         | Represents a budget for tracking and notifying teams on their spending.    |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `scopeName`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored when activity clients can't resolve the name, as for products.      |
| `webhookUrl`                                                               | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |