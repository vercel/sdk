# ListPageIntegrityItems1SecurityStatus

Action taken. Reuses the `'approved' | 'rejected'` subset of `ResourceStatus` so consumers can compare entries against the resource's current status without a separate enum.

## Example Usage

```typescript
import { ListPageIntegrityItems1SecurityStatus } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItems1SecurityStatus = "rejected";
```

## Values

```typescript
"approved" | "rejected"
```