# CreateKmsIssuerPolicy


## Supported Types

### `models.CreateKmsIssuerPolicy1`

```typescript
const value: models.CreateKmsIssuerPolicy1 = {
  kind: "project-grant",
  teamId: "<id>",
  projectId: "<id>",
  environments: [],
};
```

### `models.CreateKmsIssuerPolicy2`

```typescript
const value: models.CreateKmsIssuerPolicy2 = {
  kind: "connex-grant",
  clientId: "<id>",
};
```

### `models.Policy3`

```typescript
const value: models.Policy3 = {
  kind: "integration-tokens-grant",
  integrationId: "<id>",
};
```

