# UserEventPayload551PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload551PrevBudgetScope } from "@vercel/sdk/models/fivehundredandseven.js";

let value: UserEventPayload551PrevBudgetScope = "product_group";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```