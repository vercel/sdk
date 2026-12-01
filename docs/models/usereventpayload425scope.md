# UserEventPayload425Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload425Scope } from "@vercel/sdk/models/threehundredandeightyeight.js";

let value: UserEventPayload425Scope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```