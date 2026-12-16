# GetRollingReleaseV2ResponseBodyRollingReleaseRollingRelease

The project's most recent release, or null when none started in the last 90 days

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyRollingReleaseRollingRelease } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyRollingReleaseRollingRelease = {
  abort: {
    cause: "HEALTH_CHECK",
    healthCheckNumber: 12,
    stageIndex: 1,
    userId: "usr_abc123",
  },
  baseDeployment: {
    createdAt: 1540257589405,
    id: "dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ",
    name: "my-project",
    readyState: "READY",
    source: "cli",
    target: null,
    url: "my-instant-deployment-3ij3cxz9qr.now.sh",
  },
  finishedAt: 1716212300000,
  promotedByHealthCheckNumber: 30,
  promotingAt: 1716212000000,
  releaseId: "rel_abc123",
  stageIndex: 1,
  stages: [],
  startedAt: 1716210500000,
  status: "ACTIVE",
  targetDeployment: {
    createdAt: 1540257589405,
    id: "dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ",
    name: "my-project",
    readyState: "READY",
    source: "cli",
    target: null,
    url: "my-instant-deployment-3ij3cxz9qr.now.sh",
  },
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      | Example                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `abort`                                                                                                                          | [models.Abort](../models/abort.md)                                                                                               | :heavy_minus_sign:                                                                                                               | Present when the release was aborted                                                                                             |                                                                                                                                  |
| `baseDeployment`                                                                                                                 | [models.BaseDeployment](../models/basedeployment.md)                                                                             | :heavy_check_mark:                                                                                                               | The deployment serving production traffic when the release started                                                               |                                                                                                                                  |
| `finishedAt`                                                                                                                     | *number*                                                                                                                         | :heavy_minus_sign:                                                                                                               | Unix timestamp in milliseconds when the release completed or was aborted                                                         | 1716212300000                                                                                                                    |
| `promotedByHealthCheckNumber`                                                                                                    | *number*                                                                                                                         | :heavy_minus_sign:                                                                                                               | The health-check run whose pass started the promotion                                                                            | 30                                                                                                                               |
| `promotingAt`                                                                                                                    | *number*                                                                                                                         | :heavy_minus_sign:                                                                                                               | Unix timestamp in milliseconds when the release started promoting the target deployment                                          | 1716212000000                                                                                                                    |
| `releaseId`                                                                                                                      | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | The release's identifier                                                                                                         | rel_abc123                                                                                                                       |
| `stageIndex`                                                                                                                     | *number*                                                                                                                         | :heavy_check_mark:                                                                                                               | The 0-based index into `stages` of the latest stage the release entered                                                          | 1                                                                                                                                |
| `stages`                                                                                                                         | [models.GetRollingReleaseV2ResponseBodyRollingReleaseStages](../models/getrollingreleasev2responsebodyrollingreleasestages.md)[] | :heavy_check_mark:                                                                                                               | Every stage before the final 100% stage                                                                                          |                                                                                                                                  |
| `startedAt`                                                                                                                      | *number*                                                                                                                         | :heavy_check_mark:                                                                                                               | Unix timestamp in milliseconds when the release started                                                                          | 1716210500000                                                                                                                    |
| `status`                                                                                                                         | [models.GetRollingReleaseV2ResponseBodyStatus](../models/getrollingreleasev2responsebodystatus.md)                               | :heavy_check_mark:                                                                                                               | The release's status. `PROMOTING` means the last stage passed and the target deployment is being promoted to production          | ACTIVE                                                                                                                           |
| `targetDeployment`                                                                                                               | [models.TargetDeployment](../models/targetdeployment.md)                                                                         | :heavy_check_mark:                                                                                                               | The deployment being rolled out                                                                                                  |                                                                                                                                  |