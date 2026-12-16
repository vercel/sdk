# GetRollingReleaseV2ResponseBodyStatus

The release's status. `PROMOTING` means the last stage passed and the target deployment is being promoted to production

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyStatus } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyStatus = "ACTIVE";
```

## Values

```typescript
"ABORTED" | "ACTIVE" | "COMPLETE" | "PROMOTING"
```