# PrivateLinkNetworkEndpointStatus

The current state of the endpoint. - `creating`: the endpoint is being created. - `pending-acceptance`: waiting for the endpoint service owner to accept the connection. - `provisioning`: the connection was accepted and AWS is finishing setup. - `available`: the endpoint is fully provisioned and ready to use. - `rejected`: the endpoint service owner rejected the connection. - `failed`: the endpoint could not be provisioned. - `deleting`: the endpoint is being deleted.

## Example Usage

```typescript
import { PrivateLinkNetworkEndpointStatus } from "@vercel/sdk/models/privatelinknetworkendpoint.js";

let value: PrivateLinkNetworkEndpointStatus = "available";
```

## Values

```typescript
"available" | "creating" | "deleting" | "failed" | "pending-acceptance" | "provisioning" | "rejected"
```