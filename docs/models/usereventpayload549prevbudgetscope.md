# UserEventPayload549PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload549PrevBudgetScope } from "@vercel/sdk/models/fivehundredandfive.js";

let value: UserEventPayload549PrevBudgetScope = "organization";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```