# ForkDriveSnapshotV1RequestBody

## Example Usage

```typescript
import { ForkDriveSnapshotV1RequestBody } from "@vercel/sdk/models/forkdrivesnapshotv1op.js";

let value: ForkDriveSnapshotV1RequestBody = {
  name: "workspace-fork",
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              | Example                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                   | *string*                                                                                                 | :heavy_check_mark:                                                                                       | Name for the forked drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores). | workspace-fork                                                                                           |