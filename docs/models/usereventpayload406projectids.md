# UserEventPayload406ProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayload406ProjectIds } from "@vercel/sdk/models/threehundredandeightynine.js";

let value: UserEventPayload406ProjectIds = {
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
| `type`                                                                             | [models.UserEventPayload406BeforeType](../models/usereventpayload406beforetype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |