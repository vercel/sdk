# GetRollingReleaseV2ResponseBodyHealthCheck

The stage's health check, or null when the stage advances on its duration alone

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyHealthCheck } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyHealthCheck = {
  excludePaths: [
    "/api/health",
  ],
  excludeStatusCodes: [
    503,
  ],
  failureThreshold: 3,
  significanceLevel: 0.05,
  type: "error-rate-5xx",
  windowSize: 5,
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `excludePaths`                                                                                 | *string*[]                                                                                     | :heavy_check_mark:                                                                             | Request paths, matched exactly without the query string, dropped from both counts              | [<br/>"/api/health"<br/>]                                                                      |
| `excludeStatusCodes`                                                                           | *number*[]                                                                                     | :heavy_check_mark:                                                                             | Response statuses dropped from both the error and the total count                              | [<br/>503<br/>]                                                                                |
| `failureThreshold`                                                                             | *number*                                                                                       | :heavy_check_mark:                                                                             | Failing runs within the window that abort the release                                          | 3                                                                                              |
| `significanceLevel`                                                                            | *number*                                                                                       | :heavy_check_mark:                                                                             | A run fails only when the canary is worse and its one-sided Fisher p-value is below this       | 0.05                                                                                           |
| `type`                                                                                         | [models.GetRollingReleaseV2ResponseBodyType](../models/getrollingreleasev2responsebodytype.md) | :heavy_check_mark:                                                                             | What the check compares between the canary and the base                                        | error-rate-5xx                                                                                 |
| `windowSize`                                                                                   | *number*                                                                                       | :heavy_check_mark:                                                                             | The most recent conclusive runs the failure threshold is counted against                       | 5                                                                                              |