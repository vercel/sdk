# UserEventPayload529Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload529Scope } from "@vercel/sdk/models/usereventpayload484previous.js";

let value: UserEventPayload529Scope = "organization";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```