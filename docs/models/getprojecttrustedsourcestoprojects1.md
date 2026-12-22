# GetProjectTrustedSourcesToProjects1

The target envs on the current project that may be accessed.

## Example Usage

```typescript
import { GetProjectTrustedSourcesToProjects1 } from "@vercel/sdk/models/getprojecttrustedsourcesop.js";

let value: GetProjectTrustedSourcesToProjects1 = {
  slugs: [],
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `preset`                                                                                                                 | [models.GetProjectTrustedSourcesToProjectsResponsePreset](../models/getprojecttrustedsourcestoprojectsresponsepreset.md) | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `slugs`                                                                                                                  | *string*[]                                                                                                               | :heavy_check_mark:                                                                                                       | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.    |