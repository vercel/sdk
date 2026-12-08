# UserEventPayload518Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload518Scope } from "@vercel/sdk/models/usereventpayload469action.js";

let value: UserEventPayload518Scope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```