# UserEventPayload430PrevBudgetScope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload430PrevBudgetScope } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: UserEventPayload430PrevBudgetScope = "organization";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```