# CreateDeploymentBuildMachineDeploymentsArchitecture

Only `arm64` is recorded, from the project's `resourceConfig.buildMachine.architecture`. Absent means x86_64.

## Example Usage

```typescript
import { CreateDeploymentBuildMachineDeploymentsArchitecture } from "@vercel/sdk/models/createdeploymentservicesdeploymentsbuilder.js";

let value: CreateDeploymentBuildMachineDeploymentsArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```