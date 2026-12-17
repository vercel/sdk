# UserEventPayload540PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload540PrevBudgetScope } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: UserEventPayload540PrevBudgetScope = "project";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```