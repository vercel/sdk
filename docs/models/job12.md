# Job12

## Example Usage

```typescript
import { Job12 } from "@vercel/sdk/models/usereventjobpayload629commitverification.js";

let value: Job12 = {
  headInfo: {
    owner: "<value>",
    ownerId: "<id>",
    ref: "<value>",
    repo: "<value>",
    repoId: "<id>",
    sha: "<value>",
  },
  installationId: "<id>",
  owner: "<value>",
  ownerId: "<id>",
  prId: 4415.46,
  projectId: null,
  provider: "entire",
  repo: "<value>",
  repoId: "<id>",
  type: "entire-now-comment",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `createdAt`                                                                                  | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `customEnvId`                                                                                | *any*                                                                                        | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `eventful`                                                                                   | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `gitComments`                                                                                | [models.UserEventJobPayload6212GitComments](../models/usereventjobpayload6212gitcomments.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `headInfo`                                                                                   | [models.UserEventJobPayload6212HeadInfo](../models/usereventjobpayload6212headinfo.md)       | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `installationId`                                                                             | *string*                                                                                     | :heavy_check_mark:                                                                           | Entire plugin installation id (`ins_…`) used to resolve the credential.                      |
| `linkedProjectId`                                                                            | *string*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `owner`                                                                                      | *string*                                                                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `ownerId`                                                                                    | *string*                                                                                     | :heavy_check_mark:                                                                           | Entire project id that owns the installation.                                                |
| `prId`                                                                                       | *number*                                                                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectId`                                                                                  | *any*                                                                                        | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `provider`                                                                                   | [models.UserEventJobPayload6212Provider](../models/usereventjobpayload6212provider.md)       | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `repo`                                                                                       | *string*                                                                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `repoId`                                                                                     | *string*                                                                                     | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `type`                                                                                       | *"entire-now-comment"*                                                                       | :heavy_check_mark:                                                                           | N/A                                                                                          |