# UserEventPayload596Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload596Scope } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: UserEventPayload596Scope = "team";
```

## Values

```typescript
"project" | "team" | "user"
```