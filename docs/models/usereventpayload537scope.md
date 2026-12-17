# UserEventPayload537Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload537Scope } from "@vercel/sdk/models/fourhundredandninetyfour.js";

let value: UserEventPayload537Scope = "product";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```