# UserEventPayload519Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload519Scope } from "@vercel/sdk/models/usereventpayload468action.js";

let value: UserEventPayload519Scope = "team";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```