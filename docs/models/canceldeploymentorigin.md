# CancelDeploymentOrigin

Reference back to the entity on the platform that initiated the deployment.

## Example Usage

```typescript
import { CancelDeploymentOrigin } from "@vercel/sdk/models/canceldeploymentvaluedeploymentsresponse200applicationjsonresponsebodyservices2redirects2.js";

let value: CancelDeploymentOrigin = {
  type: "id",
  value: "<value>",
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                 | [models.CancelDeploymentDeploymentsResponseType](../models/canceldeploymentdeploymentsresponsetype.md) | :heavy_check_mark:                                                                                     | Whether the value is an opaque identifier or a URL.                                                    |
| `value`                                                                                                | *string*                                                                                               | :heavy_check_mark:                                                                                     | The identifier or URL pointing to the originating entity.                                              |