# CancelVercelCiInvocationMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { CancelVercelCiInvocationMode } from "@vercel/sdk/models/cancelvercelciinvocationop.js";

let value: CancelVercelCiInvocationMode = "stop";
```

## Values

```typescript
"cancel" | "stop"
```