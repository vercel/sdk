# GetDeploymentServicesProxy

Routing Middleware for this service.

## Example Usage

```typescript
import { GetDeploymentServicesProxy } from "@vercel/sdk/models/getdeploymenthasdeploymentsresponse200applicationjsonresponsebody2services2routesvalue.js";

let value: GetDeploymentServicesProxy = {
  entrypoint: "<value>",
};
```

## Fields

| Field                                                                                                                                                                          | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entrypoint`                                                                                                                                                                   | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`. |
| `matcher`                                                                                                                                                                      | *models.GetDeploymentServicesMatcher*                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                             | N/A                                                                                                                                                                            |