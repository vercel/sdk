# GetRollingReleaseRollingReleaseReadyState

The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.

## Example Usage

```typescript
import { GetRollingReleaseRollingReleaseReadyState } from "@vercel/sdk/models/getrollingreleaseop.js";

let value: GetRollingReleaseRollingReleaseReadyState = "READY";
```

## Values

```typescript
"BLOCKED" | "BUILDING" | "CANCELED" | "ERROR" | "INITIALIZING" | "QUEUED" | "READY"
```