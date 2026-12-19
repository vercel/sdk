# UserEventPayload545Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload545Scope } from "@vercel/sdk/models/fivehundredandfour.js";

let value: UserEventPayload545Scope = "product";
```

## Values

```typescript
"organization" | "product" | "product_group" | "project" | "team"
```