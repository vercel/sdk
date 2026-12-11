# UserEventPayload531PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload531PrevBudgetScope } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: UserEventPayload531PrevBudgetScope = "team";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```