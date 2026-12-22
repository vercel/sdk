# GetProjectTrustedSourcesOidcProviders

## Example Usage

```typescript
import { GetProjectTrustedSourcesOidcProviders } from "@vercel/sdk/models/getprojecttrustedsourcesop.js";

let value: GetProjectTrustedSourcesOidcProviders = {
  to: {
    slugs: [
      "<value 1>",
      "<value 2>",
    ],
  },
  claims: {
    "key": [],
    "key1": [
      "<value 1>",
      "<value 2>",
    ],
  },
};
```

## Fields

| Field                               | Type                                | Required                            | Description                         |
| ----------------------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| `to`                                | *models.GetProjectTrustedSourcesTo* | :heavy_check_mark:                  | N/A                                 |
| `claims`                            | Record<string, *string*[]>          | :heavy_check_mark:                  | N/A                                 |
| `label`                             | *string*                            | :heavy_minus_sign:                  | N/A                                 |