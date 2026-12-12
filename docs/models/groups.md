# Groups

## Example Usage

```typescript
import { Groups } from "@vercel/sdk/models/getmicrofrontendsgroupsop.js";

let value: Groups = {
  group: {
    fallbackEnvironment: "<value>",
    id: "<id>",
    name: "<value>",
    slug: "<value>",
  },
  projects: [
    {
      id: "<id>",
      microfrontends: {
        enabled: true,
        groupIds: [
          "<value 1>",
        ],
        isDefaultApp: false,
        updatedAt: 6552.07,
      },
      name: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `config`                                                                                           | [models.GetMicrofrontendsGroupsConfig](../models/getmicrofrontendsgroupsconfig.md)                 | :heavy_minus_sign:                                                                                 | The microfrontends configuration schema. See https://vercel.com/docs/microfrontends/configuration. |
| `configDeploymentId`                                                                               | *string*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `group`                                                                                            | [models.GetMicrofrontendsGroupsGroup](../models/getmicrofrontendsgroupsgroup.md)                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `projects`                                                                                         | [models.GetMicrofrontendsGroupsProjects](../models/getmicrofrontendsgroupsprojects.md)[]           | :heavy_check_mark:                                                                                 | N/A                                                                                                |