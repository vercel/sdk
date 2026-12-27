# CancelDeploymentBuildMachineArchitecture

Recorded on every deployment created since December 2026, from the project's `resourceConfig.buildMachine.architecture`. Absent on older deployments, which means x86_64.

## Example Usage

```typescript
import { CancelDeploymentBuildMachineArchitecture } from "@vercel/sdk/models/canceldeploymentmissing1.js";

let value: CancelDeploymentBuildMachineArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```