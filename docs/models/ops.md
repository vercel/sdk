# Ops


## Supported Types

### `models.Ops1`

```typescript
const value: models.Ops1 = {
  op: "write",
  path: "/data/report.csv",
  content: "aGVsbG8=",
  mode: "644",
};
```

### `models.Ops2`

```typescript
const value: models.Ops2 = {
  op: "rm",
  path: "/data/report.csv",
};
```

### `models.Ops3`

```typescript
const value: models.Ops3 = {
  op: "rename",
  from: "/data/report.csv",
  to: "/data/report.csv",
};
```

### `models.Ops4`

```typescript
const value: models.Ops4 = {
  op: "mkdir",
  path: "/data/report.csv",
  mode: "644",
};
```

