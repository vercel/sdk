# GetDeploymentsGitSource4

The Git source the deployment was created from, if any.

## Example Usage

```typescript
import { GetDeploymentsGitSource4 } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSource4 = {
  host: "competent-design.biz",
  org: "<value>",
  repo: "<value>",
  type: "github-custom-host",
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `host`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `org`                                                                                                                      | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `prId`                                                                                                                     | *number*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `ref`                                                                                                                      | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `repo`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `sha`                                                                                                                      | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `type`                                                                                                                     | [models.GetDeploymentsGitSourceDeploymentsResponse200Type](../models/getdeploymentsgitsourcedeploymentsresponse200type.md) | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |