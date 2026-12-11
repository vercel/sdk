# SyncState

Whether Directory Sync events are processed. Absent for directories connected before this state existed, which behave as `ACTIVE`.

## Example Usage

```typescript
import { SyncState } from "@vercel/sdk/models/organizationteamlistitem.js";

let value: SyncState = "ACTIVE";
```

## Values

```typescript
"ACTIVE" | "SETUP"
```