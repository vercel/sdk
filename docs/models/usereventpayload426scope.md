# UserEventPayload426Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload426Scope } from "@vercel/sdk/models/threehundredandeightyeight.js";

let value: UserEventPayload426Scope = "team";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```