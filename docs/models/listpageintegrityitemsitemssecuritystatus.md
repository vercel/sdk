# ListPageIntegrityItemsItemsSecurityStatus

Action taken. Reuses the `'approved' | 'rejected'` subset of `ResourceStatus` so consumers can compare entries against the resource's current status without a separate enum.

## Example Usage

```typescript
import { ListPageIntegrityItemsItemsSecurityStatus } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItemsSecurityStatus = "rejected";
```

## Values

```typescript
"approved" | "rejected"
```