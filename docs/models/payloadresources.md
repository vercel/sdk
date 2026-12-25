# PayloadResources

## Example Usage

```typescript
import { PayloadResources } from "@vercel/sdk/models/usereventpayload392action.js";

let value: PayloadResources = {
  projectIds: {
    items: {
      type: "string",
    },
    required: true,
    type: "list",
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `projectIds`                                                                       | [models.UserEventPayload408ProjectIds](../models/usereventpayload408projectids.md) | :heavy_check_mark:                                                                 | Specific project IDs or all projects on the team (`['*']`).                        |