# UpdateProjectTrustedSourcesProjectsOidcProviders

## Example Usage

```typescript
import { UpdateProjectTrustedSourcesProjectsOidcProviders } from "@vercel/sdk/models/updateprojecttrustedsourcesop.js";

let value: UpdateProjectTrustedSourcesProjectsOidcProviders = {
  to: {
    slugs: [],
  },
  claims: {
    "key": [
      "<value 1>",
      "<value 2>",
    ],
  },
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `to`                                                   | *models.UpdateProjectTrustedSourcesProjectsResponseTo* | :heavy_check_mark:                                     | N/A                                                    |
| `claims`                                               | Record<string, *string*[]>                             | :heavy_check_mark:                                     | N/A                                                    |
| `label`                                                | *string*                                               | :heavy_minus_sign:                                     | N/A                                                    |