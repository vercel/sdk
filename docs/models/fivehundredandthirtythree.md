# FiveHundredAndThirtyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyThree } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: FiveHundredAndThirtyThree = {
  budget: {
    createdAt: 6880.92,
    fixedBudget: 4019.5,
    id: "<id>",
    isActive: true,
    notifiedAt: [
      1253.59,
      5430.39,
      9750.64,
    ],
    previousSpend: [
      2411.58,
      8323.88,
      3074.31,
    ],
    teamId: "<id>",
    type: "fixed",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload533Budget](../models/usereventpayload533budget.md) | :heavy_check_mark:                                                         | Represents a budget for tracking and notifying teams on their spending.    |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `scopeName`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored when activity clients can't resolve the name, as for products.      |
| `webhookUrl`                                                               | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |