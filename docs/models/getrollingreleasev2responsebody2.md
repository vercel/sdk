# GetRollingReleaseV2ResponseBody2

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBody2 } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBody2 = {
  rollingRelease: {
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
  },
  version: "v2",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    | Example                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `rollingRelease`                                                                                                                               | [models.GetRollingReleaseV2ResponseBodyRollingReleaseRollingRelease](../models/getrollingreleasev2responsebodyrollingreleaserollingrelease.md) | :heavy_check_mark:                                                                                                                             | The project's most recent release, or null when none started in the last 90 days                                                               |                                                                                                                                                |
| `version`                                                                                                                                      | *"v2"*                                                                                                                                         | :heavy_check_mark:                                                                                                                             | Rolling releases v2 owns the project                                                                                                           | v2                                                                                                                                             |