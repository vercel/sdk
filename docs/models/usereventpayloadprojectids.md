# UserEventPayloadProjectIds

Specific project IDs or all projects on the team (`['*']`).

## Example Usage

```typescript
import { UserEventPayloadProjectIds } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: UserEventPayloadProjectIds = {
  items: {
    type: "string",
  },
  required: true,
  type: "list",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `items`                                                                | [models.UserEventPayloadItems](../models/usereventpayloaditems.md)     | :heavy_check_mark:                                                     | N/A                                                                    |
| `required`                                                             | *true*                                                                 | :heavy_check_mark:                                                     | N/A                                                                    |
| `type`                                                                 | [models.UserEventPayload407Type](../models/usereventpayload407type.md) | :heavy_check_mark:                                                     | N/A                                                                    |