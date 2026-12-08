# UserEventPayload520Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload520Scope } from "@vercel/sdk/models/usereventpayload469action.js";

let value: UserEventPayload520Scope = "project";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```