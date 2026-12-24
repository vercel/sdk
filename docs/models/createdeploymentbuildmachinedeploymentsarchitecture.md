# CreateDeploymentBuildMachineDeploymentsArchitecture

Recorded on every deployment created since December 2026, from the project's `resourceConfig.buildMachine.architecture`. Absent on older deployments, which means x86_64.

## Example Usage

```typescript
import { CreateDeploymentBuildMachineDeploymentsArchitecture } from "@vercel/sdk/models/createdeploymentservicesdeploymentsbuilder.js";

let value: CreateDeploymentBuildMachineDeploymentsArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```