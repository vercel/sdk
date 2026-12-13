# UserEventPayload532Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload532Scope } from "@vercel/sdk/models/usereventpayload484previous.js";

let value: UserEventPayload532Scope = "project";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```