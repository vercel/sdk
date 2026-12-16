# ListPageIntegrityItemsItemsSecurityResponseStatus

Action taken. Reuses the `'approved' | 'rejected'` subset of `ResourceStatus` so consumers can compare entries against the resource's current status without a separate enum.

## Example Usage

```typescript
import { ListPageIntegrityItemsItemsSecurityResponseStatus } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItemsSecurityResponseStatus = "rejected";
```

## Values

```typescript
"approved" | "rejected"
```