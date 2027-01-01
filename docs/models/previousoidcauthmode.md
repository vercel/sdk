# PreviousOidcAuthMode

The drain's OIDC authentication mode before the update, when the mode changed; 'none' when OIDC was off.

## Example Usage

```typescript
import { PreviousOidcAuthMode } from "@vercel/sdk/models/usereventjobpayload6311provider.js";

let value: PreviousOidcAuthMode = "jwt_bearer";
```

## Values

```typescript
"jwt_bearer" | "none" | "token_exchange"
```