# PayloadResources

## Example Usage

```typescript
import { PayloadResources } from "@vercel/sdk/models/threehundredandsixtyeight.js";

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
| `projectIds`                                                                       | [models.UserEventPayload392ProjectIds](../models/usereventpayload392projectids.md) | :heavy_check_mark:                                                                 | Specific project IDs or all projects on the team (`['*']`).                        |