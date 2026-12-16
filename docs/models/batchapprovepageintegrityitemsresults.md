# BatchApprovePageIntegrityItemsResults


## Supported Types

### `models.BatchApprovePageIntegrityItemsResults1`

```typescript
const value: models.BatchApprovePageIntegrityItemsResults1 = {
  id: "<id>",
  justification: "<value>",
  kind: "script",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "user",
  },
  status: "rejected",
};
```

### `models.BatchApprovePageIntegrityItemsResults2`

```typescript
const value: models.BatchApprovePageIntegrityItemsResults2 = {
  hash: "<value>",
  id: "<id>",
  kind: "header",
  modifiedBy: "<value>",
  status: "approved",
};
```

### `models.Results3`

```typescript
const value: models.Results3 = {
  allowlistScope: "url",
  id: "<id>",
  justification: "<value>",
  kind: "connectSrc",
  modifiedBy: "<value>",
  modifier: {
    id: "<id>",
    type: "app",
  },
  status: "rejected",
};
```

### `models.Results4`

```typescript
const value: models.Results4 = {
  error: {
    code: "conflict",
    message: "<value>",
  },
  id: "<id>",
};
```

