# UserEventPayload428Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload428Scope } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: UserEventPayload428Scope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```