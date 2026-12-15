# GetRollingReleaseV2ResponseBodyRollingReleaseStages

Every stage before the final 100% stage

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyRollingReleaseStages } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyRollingReleaseStages = {
  advancedByHealthCheckNumber: 10,
  durationMs: 600000,
  finishedAt: 1716211100000,
  healthCheck: {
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
  },
  startedAt: 1716210500000,
  targetPercentage: 25,
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  | Example                                                                                                      |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `advancedByHealthCheckNumber`                                                                                | *number*                                                                                                     | :heavy_minus_sign:                                                                                           | The health-check run whose pass advanced the release out of the stage                                        | 10                                                                                                           |
| `durationMs`                                                                                                 | *number*                                                                                                     | :heavy_check_mark:                                                                                           | The minimum time in milliseconds the release stays in the stage                                              | 600000                                                                                                       |
| `finishedAt`                                                                                                 | *number*                                                                                                     | :heavy_minus_sign:                                                                                           | Unix timestamp in milliseconds when the release left the stage                                               | 1716211100000                                                                                                |
| `healthCheck`                                                                                                | [models.GetRollingReleaseV2ResponseBodyHealthCheck](../models/getrollingreleasev2responsebodyhealthcheck.md) | :heavy_check_mark:                                                                                           | The stage's health check, or null when the stage advances on its duration alone                              |                                                                                                              |
| `startedAt`                                                                                                  | *number*                                                                                                     | :heavy_minus_sign:                                                                                           | Unix timestamp in milliseconds when the release entered the stage                                            | 1716210500000                                                                                                |
| `targetPercentage`                                                                                           | *number*                                                                                                     | :heavy_check_mark:                                                                                           | The percentage of traffic served by the target deployment during the stage                                   | 25                                                                                                           |