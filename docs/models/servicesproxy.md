# ServicesProxy

Routing Middleware for this service.

## Example Usage

```typescript
import { ServicesProxy } from "@vercel/sdk/models/canceldeploymentvaluedeploymentsresponse200applicationjsonresponsebodyservices2redirectsmissing2.js";

let value: ServicesProxy = {
  entrypoint: "<value>",
};
```

## Fields

| Field                                                                                                                                                                          | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entrypoint`                                                                                                                                                                   | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`. |
| `matcher`                                                                                                                                                                      | *models.Matcher*                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                             | N/A                                                                                                                                                                            |