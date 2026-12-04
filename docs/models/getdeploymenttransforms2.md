# GetDeploymentTransforms2

## Example Usage

```typescript
import { GetDeploymentTransforms2 } from "@vercel/sdk/models/getdeploymentresponsebodygituserid.js";

let value: GetDeploymentTransforms2 = {
  args: "<value>",
  op: "set",
  type: "request.path",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `args`                                                                                           | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `env`                                                                                            | *string*[]                                                                                       | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `fallback`                                                                                       | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | Keep an earlier request.path value. Builders use this for fallback routes.                       |
| `op`                                                                                             | [models.GetDeploymentTransformsDeploymentsOp](../models/getdeploymenttransformsdeploymentsop.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `type`                                                                                           | *"request.path"*                                                                                 | :heavy_check_mark:                                                                               | N/A                                                                                              |