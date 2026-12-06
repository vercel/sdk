# ListVercelCiInvocationsMode

"cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.

## Example Usage

```typescript
import { ListVercelCiInvocationsMode } from "@vercel/sdk/models/listvercelciinvocationsop.js";

let value: ListVercelCiInvocationsMode = "stop";
```

## Values

```typescript
"cancel" | "stop"
```