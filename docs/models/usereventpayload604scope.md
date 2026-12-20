# UserEventPayload604Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload604Scope } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: UserEventPayload604Scope = "team";
```

## Values

```typescript
"project" | "team" | "user"
```