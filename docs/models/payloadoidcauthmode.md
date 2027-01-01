# PayloadOidcAuthMode

The drain's OIDC authentication mode after the update, when the mode changed; 'none' when OIDC is off.

## Example Usage

```typescript
import { PayloadOidcAuthMode } from "@vercel/sdk/models/usereventjobpayload6311provider.js";

let value: PayloadOidcAuthMode = "token_exchange";
```

## Values

```typescript
"jwt_bearer" | "none" | "token_exchange"
```