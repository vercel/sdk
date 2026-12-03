# GetDeploymentsGitSource1

The Git source the deployment was created from, if any.

## Example Usage

```typescript
import { GetDeploymentsGitSource1 } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSource1 = {
  repoId: "<id>",
  type: "github",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `prId`                                                                         | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `ref`                                                                          | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `repoId`                                                                       | *models.GetDeploymentsGitSourceRepoId*                                         | :heavy_check_mark:                                                             | N/A                                                                            |
| `sha`                                                                          | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `type`                                                                         | [models.GetDeploymentsGitSourceType](../models/getdeploymentsgitsourcetype.md) | :heavy_check_mark:                                                             | N/A                                                                            |