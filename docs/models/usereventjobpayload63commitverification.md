# UserEventJobPayload63CommitVerification

Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported

## Example Usage

```typescript
import { UserEventJobPayload63CommitVerification } from "@vercel/sdk/models/deployment.js";

let value: UserEventJobPayload63CommitVerification = "verified";
```

## Values

```typescript
"unknown" | "unverified" | "verified"
```