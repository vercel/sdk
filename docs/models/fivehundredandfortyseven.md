# FiveHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortySeven } from "@vercel/sdk/models/fivehundredandfive.js";

let value: FiveHundredAndFortySeven = {
  budget: {
    createdAt: 7052.22,
    fixedBudget: 4110.74,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      2933.48,
      2246.02,
    ],
    previousSpend: [],
    teamId: "<id>",
    type: "fixed",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload547Budget](../models/usereventpayload547budget.md) | :heavy_check_mark:                                                         | Represents a budget for tracking and notifying teams on their spending.    |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `scopeName`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored when activity clients can't resolve the name, as for products.      |
| `webhookUrl`                                                               | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |