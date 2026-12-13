# GetMicrofrontendsGroupsApplicationsRouting

Groups of path expressions that are routed to this application. See https://vercel.com/docs/microfrontends/path-routing.

## Example Usage

```typescript
import { GetMicrofrontendsGroupsApplicationsRouting } from "@vercel/sdk/models/getmicrofrontendsgroupsop.js";

let value: GetMicrofrontendsGroupsApplicationsRouting = {
  paths: [],
};
```

## Fields

| Field                                                                                                                                                                  | Type                                                                                                                                                                   | Required                                                                                                                                                               | Description                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `flag`                                                                                                                                                                 | *string*                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                     | The name of the feature flag that controls routing for this group of paths. See https://vercel.com/docs/microfrontends/path-routing#routing-changes-safely-with-flags. |
| `group`                                                                                                                                                                | *string*                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                     | Group name for the paths.                                                                                                                                              |
| `paths`                                                                                                                                                                | *string*[]                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                     | A list of path expressions that are routed to this application. See https://vercel.com/docs/microfrontends/path-routing#supported-path-expressions.                    |