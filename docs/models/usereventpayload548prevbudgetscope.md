# UserEventPayload548PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload548PrevBudgetScope } from "@vercel/sdk/models/fivehundredandfour.js";

let value: UserEventPayload548PrevBudgetScope = "product_group";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```