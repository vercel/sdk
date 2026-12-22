# UpdateProjectTrustedSourcesToProjectsResponse1

The target envs on the current project that may be accessed.

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesToProjectsResponse1 } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesToProjectsResponse1 = {
  slugs: [],
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `preset`                                                                                                                       | [models.UpdateProjectTrustedSourcesToProjectsResponsePreset](../models/updateprojecttrustedsourcestoprojectsresponsepreset.md) | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `slugs`                                                                                                                        | *string*[]                                                                                                                     | :heavy_check_mark:                                                                                                             | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.          |