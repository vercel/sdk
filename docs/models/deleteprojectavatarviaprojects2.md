# DeleteProjectAvatarViaProjects2

Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.

## Example Usage

```typescript
import { DeleteProjectAvatarViaProjects2 } from "@vercel/sdk/models/deleteprojectavatartoprojectsresponse200preset.js";

let value: DeleteProjectAvatarViaProjects2 = {
  integration: {
    configurationId: "<id>",
    integrationId: "<id>",
  },
  type: "integration",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `integration`                                                                                              | [models.DeleteProjectAvatarViaProjectsIntegration](../models/deleteprojectavatarviaprojectsintegration.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | *"integration"*                                                                                            | :heavy_check_mark:                                                                                         | N/A                                                                                                        |