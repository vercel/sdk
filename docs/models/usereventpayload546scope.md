# UserEventPayload546Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload546Scope } from "@vercel/sdk/models/fivehundredandfive.js";

let value: UserEventPayload546Scope = "product";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```