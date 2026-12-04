# DeleteProjectAvatarViaProjects1

Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.

## Example Usage

```typescript
import { DeleteProjectAvatarViaProjects1 } from "@vercel/sdk/models/deleteprojectavatartoprojectsresponse200preset.js";

let value: DeleteProjectAvatarViaProjects1 = {
  app: {
    id: "<id>",
  },
  type: "app",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `app`                                                                                      | [models.DeleteProjectAvatarViaProjectsApp](../models/deleteprojectavatarviaprojectsapp.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `type`                                                                                     | *"app"*                                                                                    | :heavy_check_mark:                                                                         | N/A                                                                                        |