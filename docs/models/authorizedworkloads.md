# AuthorizedWorkloads

## Example Usage

```typescript
import { AuthorizedWorkloads } from "@vercel/sdk/models/perimeter.js";

let value: AuthorizedWorkloads = {
  ownerId: "<id>",
  workloadType: "build",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `allProjects`                                                      | *boolean*                                                          | :heavy_minus_sign:                                                 | N/A                                                                |
| `ownerId`                                                          | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `projectId`                                                        | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `workloadType`                                                     | [models.PerimeterWorkloadType](../models/perimeterworkloadtype.md) | :heavy_check_mark:                                                 | N/A                                                                |