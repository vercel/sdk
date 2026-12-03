# UserEventPayload428PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload428PrevBudgetScope } from "@vercel/sdk/models/threehundredandninety.js";

let value: UserEventPayload428PrevBudgetScope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```