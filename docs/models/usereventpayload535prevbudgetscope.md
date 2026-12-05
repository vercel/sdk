# UserEventPayload535PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload535PrevBudgetScope } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: UserEventPayload535PrevBudgetScope = "team";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```