# UserEventPayload401ProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayload401ProjectIds } from "@vercel/sdk/models/usereventpayload380configuration.js";

let value: UserEventPayload401ProjectIds = {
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
| `type`                                                                             | [models.UserEventPayload401BeforeType](../models/usereventpayload401beforetype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |