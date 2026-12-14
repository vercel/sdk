# UserEventPayload585Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload585Scope } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: UserEventPayload585Scope = "user";
```

## Values

```typescript
"project" | "team" | "user"
```