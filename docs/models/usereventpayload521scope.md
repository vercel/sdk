# UserEventPayload521Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload521Scope } from "@vercel/sdk/models/usereventpayload473action.js";

let value: UserEventPayload521Scope = "project";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```