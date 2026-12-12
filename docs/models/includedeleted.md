# IncludeDeleted

Whether to include soft-deleted credentials. Only those on the first page of the read are returned, so the set can be partial.

## Example Usage

```typescript
import { IncludeDeleted } from "@vercel/sdk/models/listaigatewaybyokcredentialsop.js";

let value: IncludeDeleted = "true";
```

## Values

```typescript
"true" | "false"
```