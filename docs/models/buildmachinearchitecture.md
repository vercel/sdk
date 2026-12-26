# BuildMachineArchitecture

Recorded on every deployment created since December 2026, from the project's `resourceConfig.buildMachine.architecture`. Absent on older deployments, which means x86_64.

## Example Usage

```typescript
import { BuildMachineArchitecture } from "@vercel/sdk/models/canceldeploymentmissing1.js";

let value: BuildMachineArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```