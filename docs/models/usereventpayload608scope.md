# UserEventPayload608Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload608Scope } from "@vercel/sdk/models/fivehundredandseventysix.js";

let value: UserEventPayload608Scope = "project";
```

## Values

```typescript
"project" | "team" | "user"
```