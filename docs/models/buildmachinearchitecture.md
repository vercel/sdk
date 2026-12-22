# BuildMachineArchitecture

Only `arm64` is recorded, from the project's `resourceConfig.buildMachine.architecture`. Absent means x86_64.

## Example Usage

```typescript
import { BuildMachineArchitecture } from "@vercel/sdk/models/canceldeploymentmissing1.js";

let value: BuildMachineArchitecture = "x86_64";
```

## Values

```typescript
"arm64" | "x86_64"
```