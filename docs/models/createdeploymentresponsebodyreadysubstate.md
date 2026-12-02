# CreateDeploymentResponseBodyReadySubstate

The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.

## Example Usage

```typescript
import { CreateDeploymentResponseBodyReadySubstate } from "@vercel/sdk/models/createdeploymentvaluedeploymentsresponse200applicationjsonresponsebody2serviceseq.js";

let value: CreateDeploymentResponseBodyReadySubstate = "ROLLING";
```

## Values

```typescript
"PROMOTED" | "ROLLING" | "STAGED"
```