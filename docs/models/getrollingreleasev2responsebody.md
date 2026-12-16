# GetRollingReleaseV2ResponseBody


## Supported Types

### `models.GetRollingReleaseV2ResponseBody1`

```typescript
const value: models.GetRollingReleaseV2ResponseBody1 = {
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

### `models.GetRollingReleaseV2ResponseBody2`

```typescript
const value: models.GetRollingReleaseV2ResponseBody2 = {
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

