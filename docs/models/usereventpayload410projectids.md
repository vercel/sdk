# UserEventPayload410ProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayload410ProjectIds } from "@vercel/sdk/models/usereventpayload394action.js";

let value: UserEventPayload410ProjectIds = {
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
| `type`                                                                             | [models.UserEventPayload410BeforeType](../models/usereventpayload410beforetype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |