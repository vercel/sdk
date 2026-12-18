# ListAliasesMicrofrontends

The microfrontends for the alias including the routing configuration

## Example Usage

```typescript
import { ListAliasesMicrofrontends } from "@vercel/sdk/models/listaliasesop.js";

let value: ListAliasesMicrofrontends = {
  applications: [
    {
      fallbackHost: "<value>",
      projectId: "<id>",
    },
  ],
  defaultApp: {
    projectId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                                                                                                               | Type                                                                                                                                                                                                                | Required                                                                                                                                                                                                            | Description                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `applications`                                                                                                                                                                                                      | *models.ListAliasesApplications*                                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                                                                  | N/A                                                                                                                                                                                                                 |
| `defaultApp`                                                                                                                                                                                                        | [models.ListAliasesDefaultApp](../models/listaliasesdefaultapp.md)                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                                                  | N/A                                                                                                                                                                                                                 |
| `inheritStandardProtectionAsAll`                                                                                                                                                                                    | *true*                                                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                                  | Set on the aliases of a child project that protects its production domains. The default app's Standard Protection then protects every path of the alias, including the paths served by other projects in the group. |