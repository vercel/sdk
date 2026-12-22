# UpdateProjectTrustedSourcesProjects

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesProjects } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesProjects = {};
```

## Fields

| Field                                                                                                                                       | Type                                                                                                                                        | Required                                                                                                                                    | Description                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`                                                                                                                                     | *string*                                                                                                                                    | :heavy_minus_sign:                                                                                                                          | The label or description of the trusted source                                                                                              |
| `customAllow`                                                                                                                               | [models.UpdateProjectTrustedSourcesCustomAllow](../models/updateprojecttrustedsourcescustomallow.md)[]                                      | :heavy_minus_sign:                                                                                                                          | Optional overrides for the default same-env-by-slug matching. An empty array denies all access and is only allowed for the current project. |