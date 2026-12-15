# ResponseBodyItems


## Supported Types

### `models.ListPageIntegrityItemsItems1`

```typescript
const value: models.ListPageIntegrityItemsItems1 = {
  approvalScope: "preview",
  astHash: "<value>",
  contentHash: "<value>",
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "user",
      },
      hash: "<value>",
      justification: "<value>",
      status: "approved",
      timestamp: 5771.46,
      userId: "<id>",
    },
  ],
  firstSeen: 2733,
  id: "<id>",
  justification: "<value>",
  kind: "script",
  lastChecked: 3760.98,
  lastSeen: 6503.93,
  modifiedAt: 2551.21,
  modifiedBy: null,
  seenInPreview: true,
  seenInProduction: false,
  seenOnPages: [
    "<value 1>",
  ],
  source: "crawler",
  staticSignals: {
    destinationHosts: [
      "<value 1>",
      "<value 2>",
    ],
    hasDynamicDestinations: true,
    inputCapture: [
      "<value 1>",
    ],
    networkApis: [
      "<value 1>",
    ],
    targetingKeywords: [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
  },
  status: "approved",
};
```

### `models.ListPageIntegrityItemsItems2`

```typescript
const value: models.ListPageIntegrityItemsItems2 = {
  approved: [
    {
      decisionHistory: [
        {
          actor: {
            id: "<id>",
            type: "system",
          },
          hash: "<value>",
          justification: "<value>",
          status: "approved",
          timestamp: 8751.26,
          userId: "<id>",
        },
      ],
      hash: "<value>",
      modifiedAt: 3256.07,
      modifiedBy: "<value>",
      value: null,
    },
  ],
  headerName: "<value>",
  id: "<id>",
  kind: "header",
  pending: [],
  rejected: [],
};
```

### `models.Items3`

```typescript
const value: models.Items3 = {
  allowlistedValue: "<value>",
  approvalScope: "preview",
  decisionHistory: [],
  firstSeen: 6115.89,
  id: "<id>",
  initiatingScripts: [
    "<value 1>",
  ],
  justification: "<value>",
  kind: "connectSrc",
  lastSeen: 3737.18,
  modifiedAt: 8240,
  modifiedBy: "<value>",
  normalization: {
    appliedDomain: null,
    justification: "<value>",
    normalized: true,
    ruleSource: "user",
  },
  seenInPreview: true,
  seenInProduction: true,
  seenOnPages: [
    "<value 1>",
    "<value 2>",
  ],
  source: "crawler",
  status: "approved",
};
```

