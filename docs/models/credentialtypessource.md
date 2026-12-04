# CredentialTypesSource

Where `credentialTypes` come from: `resource` when the resource has its own, `integration` for the integration's default, `global` for Vercel's default. Unless `resource`, the resource follows that default and Update Resource can set its own.

## Example Usage

```typescript
import { CredentialTypesSource } from "@vercel/sdk/models/getintegrationresourceop.js";

let value: CredentialTypesSource = "integration";
```

## Values

```typescript
"global" | "integration" | "resource"
```