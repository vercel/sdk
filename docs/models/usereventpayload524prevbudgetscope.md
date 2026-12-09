# UserEventPayload524PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload524PrevBudgetScope } from "@vercel/sdk/models/usereventpayload473action.js";

let value: UserEventPayload524PrevBudgetScope = "team";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```