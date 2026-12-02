# GetDeploymentTransformsDeployments2

## Example Usage

```typescript
import { GetDeploymentTransformsDeployments2 } from "@vercel/sdk/models/getdeploymentservicesdeploymentsresponse200applicationjsontype.js";

let value: GetDeploymentTransformsDeployments2 = {
  args: "<value>",
  op: "set",
  type: "request.path",
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `args`                                                                                                                 | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `env`                                                                                                                  | *string*[]                                                                                                             | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |
| `fallback`                                                                                                             | *boolean*                                                                                                              | :heavy_minus_sign:                                                                                                     | Keep an earlier request.path value. Builders use this for fallback routes.                                             |
| `op`                                                                                                                   | [models.GetDeploymentTransformsDeploymentsResponse200Op](../models/getdeploymenttransformsdeploymentsresponse200op.md) | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `type`                                                                                                                 | *"request.path"*                                                                                                       | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |