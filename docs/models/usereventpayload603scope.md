# UserEventPayload603Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload603Scope } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: UserEventPayload603Scope = "user";
```

## Values

```typescript
"project" | "team" | "user"
```