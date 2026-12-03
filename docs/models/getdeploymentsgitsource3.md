# GetDeploymentsGitSource3

The Git source the deployment was created from, if any.

## Example Usage

```typescript
import { GetDeploymentsGitSource3 } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSource3 = {
  host: "acidic-oil.name",
  repoId: "<id>",
  type: "github-custom-host",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `host`                                                                                                               | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `prId`                                                                                                               | *number*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `ref`                                                                                                                | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `repoId`                                                                                                             | *models.GetDeploymentsGitSourceDeploymentsRepoId*                                                                    | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `sha`                                                                                                                | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `type`                                                                                                               | [models.GetDeploymentsGitSourceDeploymentsResponseType](../models/getdeploymentsgitsourcedeploymentsresponsetype.md) | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |