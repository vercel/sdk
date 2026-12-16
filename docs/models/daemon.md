# Daemon

Set when this build produces the named daemon.

## Example Usage

```typescript
import { Daemon } from "@vercel/sdk/models/canceldeploymentresponsebody.js";

let value: Daemon = {
  name: "<value>",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `bindings`                                                                                 | [models.CancelDeploymentServicesBindings](../models/canceldeploymentservicesbindings.md)[] | :heavy_minus_sign:                                                                         | Bindings to services in the same deployment.                                               |
| `command`                                                                                  | *string*[]                                                                                 | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `entrypoint`                                                                               | *string*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `image`                                                                                    | *string*                                                                                   | :heavy_minus_sign:                                                                         | Prebuilt Vercel Container Registry image to run instead of building one.                   |
| `instances`                                                                                | Record<string, *number*>                                                                   | :heavy_minus_sign:                                                                         | Instance counts by region.                                                                 |
| `livenessProbe`                                                                            | [models.ServicesLivenessProbe](../models/serviceslivenessprobe.md)                         | :heavy_minus_sign:                                                                         | A Kubernetes-style HTTP liveness probe.                                                    |
| `perimeter`                                                                                | *string*                                                                                   | :heavy_minus_sign:                                                                         | ID of the perimeter (`pmtr_...`) the daemon runs inside.                                   |
| `replicas`                                                                                 | Record<string, *number*>                                                                   | :heavy_minus_sign:                                                                         | Instance counts by region.                                                                 |
| `resources`                                                                                | [models.ServicesResources](../models/servicesresources.md)                                 | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `root`                                                                                     | *string*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `terminationGracePeriodSeconds`                                                            | *number*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `buildTarget`                                                                              | *string*                                                                                   | :heavy_minus_sign:                                                                         | Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.                            |
| `name`                                                                                     | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |