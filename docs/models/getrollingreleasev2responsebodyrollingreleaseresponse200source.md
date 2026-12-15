# GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Source

Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.

## Example Usage

```typescript
import { GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Source } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: GetRollingReleaseV2ResponseBodyRollingReleaseResponse200Source =
  "cli";
```

## Values

```typescript
"api-trigger-git-deploy" | "cli" | "clone/repo" | "drop" | "git" | "git-deploy-hook" | "import" | "import/repo" | "redeploy" | "v0-web"
```