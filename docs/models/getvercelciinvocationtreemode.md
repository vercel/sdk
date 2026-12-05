# GetVercelCiInvocationTreeMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { GetVercelCiInvocationTreeMode } from "@vercel/sdk/models/getvercelciinvocationtreeop.js";

let value: GetVercelCiInvocationTreeMode = "cancel";
```

## Values

```typescript
"cancel" | "stop"
```