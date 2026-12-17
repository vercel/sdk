# UserEventPayload594Scope

Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.

## Example Usage

```typescript
import { UserEventPayload594Scope } from "@vercel/sdk/models/fivehundredandsixty.js";

let value: UserEventPayload594Scope = "team";
```

## Values

```typescript
"project" | "team" | "user"
```