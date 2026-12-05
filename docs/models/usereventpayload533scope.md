# UserEventPayload533Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload533Scope } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: UserEventPayload533Scope = "team";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```