# FiveHundredAndTwentyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyTwo } from "@vercel/sdk/models/usereventpayload473action.js";

let value: FiveHundredAndTwentyTwo = {
  budget: {
    createdAt: 8906.19,
    fixedBudget: 4806.66,
    id: "<id>",
    isActive: true,
    notifiedAt: [
      5239.22,
      8117.7,
      493.25,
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
| `budget`                                                                   | [models.UserEventPayload522Budget](../models/usereventpayload522budget.md) | :heavy_check_mark:                                                         | Represents a budget for tracking and notifying teams on their spending.    |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `scopeName`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored when activity clients can't resolve the name, as for products.      |
| `webhookUrl`                                                               | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |