# StopVercelCiInvocationMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { StopVercelCiInvocationMode } from "@vercel/sdk/models/stopvercelciinvocationop.js";

let value: StopVercelCiInvocationMode = "stop";
```

## Values

```typescript
"cancel" | "stop"
```