# GetDeploymentBuildMachineDeploymentsArchitecture

Recorded on every deployment created since December 2026, from the project's `resourceConfig.buildMachine.architecture`. Absent on older deployments, which means x86_64.

## Example Usage

```typescript
import { GetDeploymentBuildMachineDeploymentsArchitecture } from "@vercel/sdk/models/getdeploymenttransformstarget.js";

let value: GetDeploymentBuildMachineDeploymentsArchitecture = "arm64";
```

## Values

```typescript
"arm64" | "x86_64"
```