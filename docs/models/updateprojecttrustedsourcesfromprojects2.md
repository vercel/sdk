# UpdateProjectTrustedSourcesFromProjects2

The source envs on the trusted project that are allowed to access `to`.

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesFromProjects2 } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesFromProjects2 = {
  preset: "all-custom",
};
```

## Fields

| Field                                                                                                                                    | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `preset`                                                                                                                                 | [models.UpdateProjectTrustedSourcesFromProjectsResponse200Preset](../models/updateprojecttrustedsourcesfromprojectsresponse200preset.md) | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |
| `slugs`                                                                                                                                  | *string*[]                                                                                                                               | :heavy_minus_sign:                                                                                                                       | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.                    |