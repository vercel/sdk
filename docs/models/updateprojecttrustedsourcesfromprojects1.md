# UpdateProjectTrustedSourcesFromProjects1

The source envs on the trusted project that are allowed to access `to`.

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesFromProjects1 } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesFromProjects1 = {
  slugs: [],
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `preset`                                                                                                                           | [models.UpdateProjectTrustedSourcesFromProjectsResponsePreset](../models/updateprojecttrustedsourcesfromprojectsresponsepreset.md) | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `slugs`                                                                                                                            | *string*[]                                                                                                                         | :heavy_check_mark:                                                                                                                 | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.              |