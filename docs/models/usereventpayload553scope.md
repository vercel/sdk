# UserEventPayload553Scope

Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).

## Example Usage

```typescript
import { UserEventPayload553Scope } from "@vercel/sdk/models/projectids2.js";

let value: UserEventPayload553Scope = "product";
```

## Values

```typescript
"organization" | "product" | "project" | "team"
```