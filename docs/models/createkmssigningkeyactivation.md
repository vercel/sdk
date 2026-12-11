# CreateKmsSigningKeyActivation

Whether the new key is activated automatically after its public key has propagated, or manually via the activate endpoint. Defaults to `automatic`.

## Example Usage

```typescript
import { CreateKmsSigningKeyActivation } from "@vercel/sdk/models/createkmssigningkeyop.js";

let value: CreateKmsSigningKeyActivation = "manual";
```

## Values

```typescript
"automatic" | "manual"
```