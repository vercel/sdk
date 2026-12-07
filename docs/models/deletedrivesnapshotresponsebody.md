# DeleteDriveSnapshotResponseBody

## Example Usage

```typescript
import { DeleteDriveSnapshotResponseBody } from "@vercel/sdk/models/deletedrivesnapshotop.js";

let value: DeleteDriveSnapshotResponseBody = {
  snapshot: {
    createdAt: 1750344501629,
    driveId: "<id>",
    driveName: "<value>",
    id: "drive_snap_abc123",
    maxSizeBytes: 1099511627776,
    name: "backup",
    projectId: "prj_abc123",
    region: "iad1",
    sizeBytes: 6848.45,
  },
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `snapshot`                                                                   | [models.DriveSnapshot](../models/drivesnapshot.md)                           | :heavy_check_mark:                                                           | This object contains information related to a Vercel Sandbox Drive Snapshot. |