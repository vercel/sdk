# ~~GetProjectsResponseBodyProjectsDeploymentExpiration~~

Deprecated. Use /v1/settings/deployment-retention instead.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

## Example Usage

```typescript
import { GetProjectsResponseBodyProjectsDeploymentExpiration } from "@vercel/sdk/models/getprojectsresponsebodyprojectsresponse200applicationjson3projectslastaliasrequesttype.js";

let value: GetProjectsResponseBodyProjectsDeploymentExpiration = {};
```

## Fields

| Field                                                                                                                     | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `deploymentsToKeep`                                                                                                       | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Minimum number of production deployments to keep for this project, even if they are over the production expiration limit. |
| `expirationDays`                                                                                                          | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.                      |
| `expirationDaysCanceled`                                                                                                  | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Number of days to keep canceled deployments before soft deletion.                                                         |
| `expirationDaysErrored`                                                                                                   | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Number of days to keep errored deployments before soft deletion.                                                          |
| `expirationDaysProduction`                                                                                                | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Number of days to keep production deployments before soft deletion.                                                       |