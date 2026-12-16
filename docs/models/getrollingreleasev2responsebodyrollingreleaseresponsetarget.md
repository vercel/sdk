# GetRollingReleaseV2ResponseBodyRollingReleaseResponseTarget

If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyRollingReleaseResponseTarget } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyRollingReleaseResponseTarget =
  "production";
```

## Values

```typescript
"production" | "staging"
```