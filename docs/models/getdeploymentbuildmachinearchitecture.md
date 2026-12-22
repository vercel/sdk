# GetDeploymentBuildMachineArchitecture

Only `arm64` is recorded, from the project's `resourceConfig.buildMachine.architecture`. Absent means x86_64.

## Example Usage

```typescript
import { GetDeploymentBuildMachineArchitecture } from "@vercel/sdk/models/getdeploymenttransformstarget.js";

let value: GetDeploymentBuildMachineArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```