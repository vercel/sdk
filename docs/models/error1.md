# Error1


## Supported Types

### `models.GetOrder11`

```typescript
const value: models.GetOrder11 = {
  code: "payment-failed",
};
```

### `models.GetOrder12`

```typescript
const value: models.GetOrder12 = {
  code: "retry-later",
};
```

### `models.GetOrder13`

```typescript
const value: models.GetOrder13 = {
  code: "tld-outage",
  details: {
    tlds: [
      {
        tldName: "<value>",
        endsAt: "<value>",
      },
    ],
  },
};
```

### `models.GetOrder14`

```typescript
const value: models.GetOrder14 = {
  code: "price-mismatch",
  details: {
    expectedPrice: 8639.69,
  },
};
```

### `models.One5`

```typescript
const value: models.One5 = {
  code: "unexpected-error",
};
```

### `models.One6`

```typescript
const value: models.One6 = {
  code: "claims-required",
  details: {
    message: "<value>",
    domainNames: [],
  },
};
```

### `models.One7`

```typescript
const value: models.One7 = {
  code: "domain-mismatch",
};
```

