# ThreeHundredAndFiftyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyOne } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndFiftyOne = {
  databaseId: "<id>",
  environment: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  region: "<value>",
};
```

## Fields

| Field                                                             | Type                                                              | Required                                                          | Description                                                       |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| `branch`                                                          | *string*                                                          | :heavy_minus_sign:                                                | N/A                                                               |
| `databaseId`                                                      | *string*                                                          | :heavy_check_mark:                                                | N/A                                                               |
| `deploymentId`                                                    | *string*                                                          | :heavy_minus_sign:                                                | Set when a deployment's OIDC token, not a user, made the request. |
| `environment`                                                     | *string*                                                          | :heavy_check_mark:                                                | N/A                                                               |
| `projectId`                                                       | *string*                                                          | :heavy_check_mark:                                                | N/A                                                               |
| `projectName`                                                     | *string*                                                          | :heavy_check_mark:                                                | N/A                                                               |
| `region`                                                          | *string*                                                          | :heavy_check_mark:                                                | N/A                                                               |