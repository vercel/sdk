# GetMicrofrontendsGroupsConfig

The microfrontends configuration schema. See https://vercel.com/docs/microfrontends/configuration.

## Example Usage

```typescript
import { GetMicrofrontendsGroupsConfig } from "@vercel/sdk/models/getmicrofrontendsgroupsop.js";

let value: GetMicrofrontendsGroupsConfig = {
  applications: {
    "key": {
      routing: [],
    },
  },
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `dollarSchema`                                                                       | *string*                                                                             | :heavy_minus_sign:                                                                   | See https://openapi.vercel.sh/microfrontends.json.                                   |
| `applications`                                                                       | Record<string, *models.GetMicrofrontendsGroupsApplications*>                         | :heavy_check_mark:                                                                   | Mapping of Vercel project names to their microfrontend configurations.               |
| `options`                                                                            | [models.GetMicrofrontendsGroupsOptions](../models/getmicrofrontendsgroupsoptions.md) | :heavy_minus_sign:                                                                   | Optional configuration options for the microfrontend.                                |
| `version`                                                                            | [models.GetMicrofrontendsGroupsVersion](../models/getmicrofrontendsgroupsversion.md) | :heavy_minus_sign:                                                                   | The version of the microfrontends config schema.                                     |