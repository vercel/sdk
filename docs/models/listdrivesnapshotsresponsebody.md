# ListDriveSnapshotsResponseBody

## Example Usage

```typescript
import { ListDriveSnapshotsResponseBody } from "@vercel/sdk/models/listdrivesnapshotsop.js";

let value: ListDriveSnapshotsResponseBody = {
  pagination: {
    count: 5411.59,
    next: "<value>",
  },
  snapshots: [
    {
      createdAt: 1750344501629,
      driveId: "<id>",
      driveName: "<value>",
      id: "drive_snap_abc123",
      maxSizeBytes: 1099511627776,
      name: "backup",
      projectId: "prj_abc123",
      region: "iad1",
      sizeBytes: 899.25,
    },
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `pagination`                                                                     | [models.ListDriveSnapshotsPagination](../models/listdrivesnapshotspagination.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `snapshots`                                                                      | [models.DriveSnapshot](../models/drivesnapshot.md)[]                             | :heavy_check_mark:                                                               | N/A                                                                              |