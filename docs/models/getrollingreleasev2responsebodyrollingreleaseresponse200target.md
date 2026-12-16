# GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Target

If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Target } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Target =
  "production";
```

## Values

```typescript
"production" | "staging"
```