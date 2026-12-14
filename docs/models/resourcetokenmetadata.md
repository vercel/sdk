# ResourceTokenMetadata

Metadata about the OIDC resource tokens Vercel can mint for this resource.

## Example Usage

```typescript
import { ResourceTokenMetadata } from "@vercel/sdk/models/createintegrationstoredirectresponsebody.js";

let value: ResourceTokenMetadata = {};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `defaultRole`      | *string*           | :heavy_minus_sign: | N/A                |
| `roles`            | *string*[]         | :heavy_minus_sign: | N/A                |