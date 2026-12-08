# UserEventPayload570Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload570Scope } from "@vercel/sdk/models/fivehundredandthirtytwo.js";

let value: UserEventPayload570Scope = "project";
```

## Values

```typescript
"project" | "team" | "user"
```