# DrainsFilterV2

## Example Usage

```typescript
import { DrainsFilterV2 } from "@vercel/sdk/models/getdrainsop.js";

let value: DrainsFilterV2 = {
  filter: {
    text: "<value>",
    type: "odata",
  },
  version: "v2",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `filter`                                           | *models.DrainsFilter*                              | :heavy_check_mark:                                 | N/A                                                |
| `version`                                          | [models.DrainsVersion](../models/drainsversion.md) | :heavy_check_mark:                                 | N/A                                                |