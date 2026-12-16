# GetRollingReleaseV2ResponseBody1

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBody1 } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBody1 = {
  rollingRelease: {
    activeStage: {
      duration: null,
      index: 1,
      isFinalStage: false,
      requireApproval: true,
      targetPercentage: 25,
    },
    advancementType: "manual-approval",
    canaryDeployment: {
      createdAt: 1716210100000,
      id: "dpl_def456",
      name: "my-shop@9c7e2f4",
      readyState: "READY",
      readyStateAt: 1716210400000,
      source: "git",
      target: "production",
      url: "9c7e2f4-my-shop.vercel.app",
    },
    currentDeployment: {
      createdAt: 1716206500000,
      id: "dpl_abc123",
      name: "my-shop@main",
      readyState: "READY",
      readyStateAt: 1716206800000,
      source: "git",
      target: "production",
      url: "my-shop.vercel.app",
    },
    nextStage: {
      duration: null,
      index: 2,
      isFinalStage: false,
      requireApproval: true,
      targetPercentage: 60,
    },
    queuedDeploymentId: "dpl_ghi789",
    stages: [
      {
        duration: null,
        index: 0,
        isFinalStage: false,
        requireApproval: true,
        targetPercentage: 5,
      },
      {
        duration: null,
        index: 1,
        isFinalStage: false,
        requireApproval: true,
        targetPercentage: 25,
      },
      {
        duration: null,
        index: 2,
        isFinalStage: false,
        requireApproval: true,
        targetPercentage: 60,
      },
      {
        duration: null,
        index: 3,
        isFinalStage: true,
        requireApproval: false,
        targetPercentage: 100,
      },
    ],
    startedAt: 1716210500000,
    state: "ACTIVE",
    substate: "PAUSED",
    updatedAt: 1716210600000,
  },
  version: "v1",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        | Example                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `rollingRelease`                                                                                                   | [models.GetRollingReleaseV2ResponseBodyRollingRelease](../models/getrollingreleasev2responsebodyrollingrelease.md) | :heavy_check_mark:                                                                                                 | The project's v1 rolling release, as GET /v1/projects/{idOrName}/rolling-release returns it                        |                                                                                                                    |
| `version`                                                                                                          | *"v1"*                                                                                                             | :heavy_check_mark:                                                                                                 | Rolling releases v1 owns the project                                                                               | v1                                                                                                                 |