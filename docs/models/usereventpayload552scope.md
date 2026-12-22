# UserEventPayload552Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload552Scope } from "@vercel/sdk/models/fivehundredandnine.js";

let value: UserEventPayload552Scope = "project";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```