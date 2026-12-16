# ListPageIntegrityItems1SecurityResponseStatus

Action taken. Reuses the `'approved' | 'rejected'` subset of `ResourceStatus` so consumers can compare entries against the resource's current status without a separate enum.

## Example Usage

```typescript
import { ListPageIntegrityItems1SecurityResponseStatus } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItems1SecurityResponseStatus = "approved";
```

## Values

```typescript
"approved" | "rejected"
```