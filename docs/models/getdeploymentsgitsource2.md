# GetDeploymentsGitSource2

The Git source the deployment was created from, if any.

## Example Usage

```typescript
import { GetDeploymentsGitSource2 } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSource2 = {
  org: "<value>",
  repo: "<value>",
  type: "github",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `org`                                                                                                | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `prId`                                                                                               | *number*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `ref`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `repo`                                                                                               | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `sha`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.GetDeploymentsGitSourceDeploymentsType](../models/getdeploymentsgitsourcedeploymentstype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |