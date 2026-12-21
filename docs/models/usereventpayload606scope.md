# UserEventPayload606Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload606Scope } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: UserEventPayload606Scope = "user";
```

## Values

```typescript
"project" | "team" | "user"
```