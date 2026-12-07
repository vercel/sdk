# UserEventPayload384ProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayload384ProjectIds } from "@vercel/sdk/models/usereventpayload346action.js";

let value: UserEventPayload384ProjectIds = {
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
| `type`                                                                             | [models.UserEventPayload384BeforeType](../models/usereventpayload384beforetype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |