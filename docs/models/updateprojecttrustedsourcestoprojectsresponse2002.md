# UpdateProjectTrustedSourcesToProjectsResponse2002

The target envs on the current project that may be accessed.

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesToProjectsResponse2002 } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesToProjectsResponse2002 = {
  preset: "all-custom",
};
```

## Fields

| Field                                                                                                                                                                                      | Type                                                                                                                                                                                       | Required                                                                                                                                                                                   | Description                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `preset`                                                                                                                                                                                   | [models.UpdateProjectTrustedSourcesToProjectsResponse200ApplicationJSONResponseBodyPreset](../models/updateprojecttrustedsourcestoprojectsresponse200applicationjsonresponsebodypreset.md) | :heavy_check_mark:                                                                                                                                                                         | N/A                                                                                                                                                                                        |
| `slugs`                                                                                                                                                                                    | *string*[]                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                         | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.                                                                      |