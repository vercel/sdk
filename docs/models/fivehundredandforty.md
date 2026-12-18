# FiveHundredAndForty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndForty } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndForty = {
  budget: {
    createdAt: 2885.26,
    fixedBudget: 5285.73,
    id: "<id>",
    isActive: false,
    notifiedAt: [
      1298.49,
    ],
    previousSpend: [
      125.12,
      219.97,
      4296.89,
    ],
    teamId: "<id>",
    type: "fixed",
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `budget`                                                                   | [models.UserEventPayload540Budget](../models/usereventpayload540budget.md) | :heavy_check_mark:                                                         | Represents a budget for tracking and notifying teams on their spending.    |
| `projectId`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored for project budgets. Same value as `budget.scopeId`.                |
| `projectName`                                                              | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `scopeName`                                                                | *string*                                                                   | :heavy_minus_sign:                                                         | Stored when activity clients can't resolve the name, as for products.      |