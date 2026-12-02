# CreateDeploymentResponseBodyDeploymentsReadyState

The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.

## Example Usage

```typescript
import { CreateDeploymentResponseBodyDeploymentsReadyState } from "@vercel/sdk/models/createdeploymentvaluedeploymentsresponse200applicationjsonresponsebody2serviceseq.js";

let value: CreateDeploymentResponseBodyDeploymentsReadyState = "READY";
```

## Values

```typescript
"BLOCKED" | "BUILDING" | "CANCELED" | "ERROR" | "INITIALIZING" | "QUEUED" | "READY"
```