# BatchRejectPageIntegrityItemsResults


## Supported Types

### `models.BatchRejectPageIntegrityItemsResults1`

```typescript
const value: models.BatchRejectPageIntegrityItemsResults1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "system",
  },
  status: "rejected",
};
```

### `models.BatchRejectPageIntegrityItemsResults2`

```typescript
const value: models.BatchRejectPageIntegrityItemsResults2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: null,
  status: "rejected",
};
```

### `models.BatchRejectPageIntegrityItemsResults3`

```typescript
const value: models.BatchRejectPageIntegrityItemsResults3 = {
  allowlistScope: "url",
  id: "<id>",
  justification: "<value>",
  kind: "connectSrc",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "system",
  },
  status: "approved",
};
```

### `models.BatchRejectPageIntegrityItemsResults4`

```typescript
const value: models.BatchRejectPageIntegrityItemsResults4 = {
  error: {
    code: "invalid_state",
    message: "<value>",
  },
  id: "<id>",
};
```

