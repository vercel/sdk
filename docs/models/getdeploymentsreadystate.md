# GetDeploymentsReadyState

The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.

## Example Usage

```typescript
import { GetDeploymentsReadyState } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsReadyState = "READY";
```

## Values

```typescript
"BLOCKED" | "BUILDING" | "CANCELED" | "DELETED" | "ERROR" | "INITIALIZING" | "QUEUED" | "READY"
```