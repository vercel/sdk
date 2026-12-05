# UserEventPayload535Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload535Scope } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: UserEventPayload535Scope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```