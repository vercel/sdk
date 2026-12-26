# UserEventPayload408ProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayload408ProjectIds } from "@vercel/sdk/models/usereventpayload392action.js";

let value: UserEventPayload408ProjectIds = {
  items: {
    type: "string",
  },
  required: true,
  type: "list",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `items`                                                                            | [models.PayloadItems](../models/payloaditems.md)                                   | :heavy_check_mark:                                                                 | N/A                                                                                |
| `required`                                                                         | *true*                                                                             | :heavy_check_mark:                                                                 | N/A                                                                                |
| `type`                                                                             | [models.UserEventPayload408BeforeType](../models/usereventpayload408beforetype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |