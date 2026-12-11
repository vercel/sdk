# UserEventPayload583Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload583Scope } from "@vercel/sdk/models/fivehundredandfortynine.js";

let value: UserEventPayload583Scope = "project";
```

## Values

```typescript
"project" | "team" | "user"
```