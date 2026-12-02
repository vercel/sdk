# ResponseBodyReadySubstate

The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.

## Example Usage

```typescript
import { ResponseBodyReadySubstate } from "@vercel/sdk/models/getdeploymentgitsourcedeploymentsresponse200applicationjsonresponsebody219type.js";

let value: ResponseBodyReadySubstate = "PROMOTED";
```

## Values

```typescript
"PROMOTED" | "ROLLING" | "STAGED"
```