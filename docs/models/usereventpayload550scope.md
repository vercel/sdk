# UserEventPayload550Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload550Scope } from "@vercel/sdk/models/fivehundredandseven.js";

let value: UserEventPayload550Scope = "team";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```