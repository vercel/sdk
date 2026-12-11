# Directory

The team's own Directory Sync directory, if it has one.

## Example Usage

```typescript
import { Directory } from "@vercel/sdk/models/organizationteamlistitem.js";

let value: Directory = {
  state: "Pennsylvania",
  type: "<value>",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `state`                                                                                                                            | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | Current state of the directory, for example `active`.                                                                              |
| `syncState`                                                                                                                        | [models.SyncState](../models/syncstate.md)                                                                                         | :heavy_minus_sign:                                                                                                                 | Whether Directory Sync events are processed. Absent for directories connected before this state existed, which behave as `ACTIVE`. |
| `type`                                                                                                                             | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | The directory provider type, for example `okta scim v2.0`.                                                                         |