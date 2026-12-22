# DeleteProjectAvatarCustomEnvironments

Internal representation of a custom environment with all required properties

## Example Usage

```typescript
import { DeleteProjectAvatarCustomEnvironments } from "@vercel/sdk/models/deleteprojectavatarprojectsbranchmatcher.js";

let value: DeleteProjectAvatarCustomEnvironments = {
  createdAt: 4984.06,
  id: "<id>",
  slug: "<value>",
  type: "development",
  updatedAt: 2146.27,
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `branchMatcher`                                                                          | [models.DeleteProjectAvatarBranchMatcher](../models/deleteprojectavatarbranchmatcher.md) | :heavy_minus_sign:                                                                       | Configuration for matching git branches to this environment                              |
| `createdAt`                                                                              | *number*                                                                                 | :heavy_check_mark:                                                                       | Timestamp when the environment was created                                               |
| `currentDeploymentAliases`                                                               | *string*[]                                                                               | :heavy_minus_sign:                                                                       | List of aliases for the current deployment                                               |
| `description`                                                                            | *string*                                                                                 | :heavy_minus_sign:                                                                       | Optional description of the environment's purpose                                        |
| `domains`                                                                                | [models.DeleteProjectAvatarDomains](../models/deleteprojectavatardomains.md)[]           | :heavy_minus_sign:                                                                       | List of domains associated with this environment                                         |
| `id`                                                                                     | *string*                                                                                 | :heavy_check_mark:                                                                       | Unique identifier for the custom environment (format: env_*)                             |
| `slug`                                                                                   | *string*                                                                                 | :heavy_check_mark:                                                                       | URL-friendly name of the environment                                                     |
| `type`                                                                                   | [models.DeleteProjectAvatarType](../models/deleteprojectavatartype.md)                   | :heavy_check_mark:                                                                       | The type of environment (production, preview, or development)                            |
| `updatedAt`                                                                              | *number*                                                                                 | :heavy_check_mark:                                                                       | Timestamp when the environment was last updated                                          |