# Outputs


## Supported Types

### `models.Outputs1`

```typescript
const value: models.Outputs1 = {
  kind: "metric",
  metric: "<value>",
  aggregation: "p99",
  unit: "hertz",
  source: {
    event: "<value>",
    kind: "raw",
  },
};
```

### `models.Outputs2`

```typescript
const value: models.Outputs2 = {
  kind: "formula",
  dependsOn: [
    "<value 1>",
  ],
};
```

