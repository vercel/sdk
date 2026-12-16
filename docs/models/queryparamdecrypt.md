# ~~QueryParamDecrypt~~

Deprecated. Use `GET /v1/projects/{idOrName}/env/{id}` to read the decrypted value of one `encrypted` variable. API v9 and later ignore `decrypt`: values of `encrypted` variables stay encrypted, and the `decrypted` field is `false`.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

## Example Usage

```typescript
import { QueryParamDecrypt } from "@vercel/sdk/models/filterprojectenvsop.js";

let value: QueryParamDecrypt = "false";
```

## Values

```typescript
"true" | "false"
```