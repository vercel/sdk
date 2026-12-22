# GetProjectTrustedSourcesCustomAllow

Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.

## Example Usage

```typescript
import { GetProjectTrustedSourcesCustomAllow } from "@vercel/sdk/models/getprojecttrustedsourcesop.js";

let value: GetProjectTrustedSourcesCustomAllow = {
  from: {
    slugs: [
      "<value 1>",
    ],
  },
  to: {
    preset: "all-custom",
  },
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `from`                                      | *models.GetProjectTrustedSourcesFrom*       | :heavy_check_mark:                          | N/A                                         |
| `to`                                        | *models.GetProjectTrustedSourcesProjectsTo* | :heavy_check_mark:                          | N/A                                         |