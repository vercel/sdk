# CreatePerimeterDefaultRoute


## Supported Types

### `models.DefaultRoute1`

```typescript
const value: models.DefaultRoute1 = {
  directInternet: {},
};
```

### `models.DefaultRoute2`

```typescript
const value: models.DefaultRoute2 = {
  secureCompute: {
    networks: [
      {
        networkId: "<id>",
        region: "<value>",
      },
    ],
  },
};
```

