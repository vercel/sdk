# ListPageIntegrityItemsResponseBody1


## Supported Types

### `models.ListPageIntegrityItems11`

```typescript
const value: models.ListPageIntegrityItems11 = {
  approvalScope: "all",
  astHash: "<value>",
  contentHash: "<value>",
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "project",
      },
      hash: "<value>",
      justification: null,
      status: "approved",
      timestamp: 3004.25,
      userId: "<id>",
    },
  ],
  firstSeen: 3234.73,
  id: "<id>",
  justification: null,
  kind: "script",
  lastChecked: 957.17,
  lastSeen: 1250.47,
  modifiedAt: null,
  modifiedBy: null,
  seenInPreview: true,
  seenInProduction: true,
  seenOnPages: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  source: "crawler",
  staticSignals: {
    destinationHosts: [],
    hasDynamicDestinations: true,
    inputCapture: [
      "<value 1>",
    ],
    networkApis: [
      "<value 1>",
      "<value 2>",
    ],
    targetingKeywords: [
      "<value 1>",
      "<value 2>",
    ],
  },
  status: "approved",
};
```

### `models.ListPageIntegrityItems12`

```typescript
const value: models.ListPageIntegrityItems12 = {
  approved: [],
  headerName: "<value>",
  id: "<id>",
  kind: "header",
  pending: [
    {
      decisionHistory: [],
      firstSeen: 4404.61,
      hash: "<value>",
      lastSeen: 922.92,
      observationCount: 5386.09,
      sampleDeploymentId: null,
      samplePath: "<value>",
      value: "<value>",
    },
  ],
  rejected: [],
};
```

### `models.ListPageIntegrityItems13`

```typescript
const value: models.ListPageIntegrityItems13 = {
  allowlistedValue: "<value>",
  approvalScope: "all",
  decisionHistory: [],
  firstSeen: 5501.63,
  id: "<id>",
  initiatingScripts: [
    "<value 1>",
    "<value 2>",
  ],
  justification: "<value>",
  kind: "connectSrc",
  lastSeen: 696.51,
  modifiedAt: 5161.24,
  modifiedBy: "<value>",
  normalization: {
    appliedDomain: "<value>",
    justification: "<value>",
    normalized: false,
    ruleSource: "user",
  },
  seenInPreview: false,
  seenInProduction: true,
  seenOnPages: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  source: "auto-imported",
  status: "approved",
};
```

