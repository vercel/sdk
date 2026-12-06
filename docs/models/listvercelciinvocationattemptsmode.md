# ListVercelCiInvocationAttemptsMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { ListVercelCiInvocationAttemptsMode } from "@vercel/sdk/models/listvercelciinvocationattemptsop.js";

let value: ListVercelCiInvocationAttemptsMode = "cancel";
```

## Values

```typescript
"cancel" | "stop"
```