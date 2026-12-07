# GetVercelCiInvocationMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { GetVercelCiInvocationMode } from "@vercel/sdk/models/getvercelciinvocationop.js";

let value: GetVercelCiInvocationMode = "stop";
```

## Values

```typescript
"cancel" | "stop"
```