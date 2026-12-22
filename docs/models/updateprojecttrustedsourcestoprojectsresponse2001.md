# UpdateProjectTrustedSourcesToProjectsResponse2001

The target envs on the current project that may be accessed.

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesToProjectsResponse2001 } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesToProjectsResponse2001 = {
  slugs: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `preset`                                                                                                                                                           | [models.UpdateProjectTrustedSourcesToProjectsResponse200ApplicationJSONPreset](../models/updateprojecttrustedsourcestoprojectsresponse200applicationjsonpreset.md) | :heavy_minus_sign:                                                                                                                                                 | N/A                                                                                                                                                                |
| `slugs`                                                                                                                                                            | *string*[]                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                 | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.                                              |