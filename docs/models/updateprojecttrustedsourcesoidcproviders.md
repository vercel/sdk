# UpdateProjectTrustedSourcesOidcProviders

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesOidcProviders } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesOidcProviders = {
  to: {
    slugs: [
      "<value 1>",
      "<value 2>",
    ],
  },
  claims: {
    "key": [],
  },
};
```

## Fields

| Field                                                                                                                         | Type                                                                                                                          | Required                                                                                                                      | Description                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `label`                                                                                                                       | *string*                                                                                                                      | :heavy_minus_sign:                                                                                                            | The label or description of the trusted source                                                                                |
| `to`                                                                                                                          | *models.UpdateProjectTrustedSourcesProjectsTo*                                                                                | :heavy_check_mark:                                                                                                            | A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set. |
| `claims`                                                                                                                      | Record<string, *string*[]>                                                                                                    | :heavy_check_mark:                                                                                                            | N/A                                                                                                                           |