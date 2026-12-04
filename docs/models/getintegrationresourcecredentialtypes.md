# GetIntegrationResourceCredentialTypes

The credential types the resource accepts: `static` for long-lived secrets, `oidc` for Vercel resource OIDC tokens

## Example Usage

```typescript
import { GetIntegrationResourceCredentialTypes } from "@vercel/sdk/models/getintegrationresourceop.js";

let value: GetIntegrationResourceCredentialTypes = "static";
```

## Values

```typescript
"oidc" | "static"
```