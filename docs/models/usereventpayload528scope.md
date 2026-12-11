# UserEventPayload528Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload528Scope } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: UserEventPayload528Scope = "product_group";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```