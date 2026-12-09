# Policy2

Allows public internet egress, optionally narrowed by allowlists.

## Example Usage

```typescript
import { Policy2 } from "@vercel/sdk/models/perimeter.js";

let value: Policy2 = {
  internet: {},
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `internet`                               | [models.Internet](../models/internet.md) | :heavy_check_mark:                       | N/A                                      |