# UpdateProjectTrustedSourcesCustomAllow

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesCustomAllow } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesCustomAllow = {
  to: {
    preset: "all-custom",
  },
  from: {
    preset: "all-custom",
  },
};
```

## Fields

| Field                                                                                                                         | Type                                                                                                                          | Required                                                                                                                      | Description                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `to`                                                                                                                          | *models.UpdateProjectTrustedSourcesTo*                                                                                        | :heavy_check_mark:                                                                                                            | A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set. |
| `from`                                                                                                                        | *models.UpdateProjectTrustedSourcesFrom*                                                                                      | :heavy_check_mark:                                                                                                            | A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set. |