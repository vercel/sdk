# StartRollingReleaseRollingReleaseReadyState

The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.

## Example Usage

```typescript
import { StartRollingReleaseRollingReleaseReadyState } from "@vercel/sdk/models/startrollingreleaseop.js";

let value: StartRollingReleaseRollingReleaseReadyState = "READY";
```

## Values

```typescript
"BLOCKED" | "BUILDING" | "CANCELED" | "ERROR" | "INITIALIZING" | "QUEUED" | "READY"
```