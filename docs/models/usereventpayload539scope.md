# UserEventPayload539Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload539Scope } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: UserEventPayload539Scope = "team";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```