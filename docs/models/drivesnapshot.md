# DriveSnapshot

This object contains information related to a Vercel Sandbox Drive Snapshot.

## Example Usage

```typescript
import { DriveSnapshot } from "@vercel/sdk/models/drivesnapshot.js";

let value: DriveSnapshot = {
  createdAt: 1750344501629,
  driveId: "<id>",
  driveName: "<value>",
  id: "drive_snap_abc123",
  maxSizeBytes: 1099511627776,
  name: "backup",
  projectId: "prj_abc123",
  region: "iad1",
  sizeBytes: 6556.19,
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    | Example                                                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `createdAt`                                                                    | *number*                                                                       | :heavy_check_mark:                                                             | The time when the drive snapshot was created, in milliseconds since the epoch. | 1750344501629                                                                  |
| `driveId`                                                                      | *string*                                                                       | :heavy_check_mark:                                                             | The ID of the drive that this snapshot was created from.                       |                                                                                |
| `driveName`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | The name of the drive that this snapshot was created from.                     |                                                                                |
| `id`                                                                           | *string*                                                                       | :heavy_check_mark:                                                             | The unique drive snapshot ID.                                                  | drive_snap_abc123                                                              |
| `maxSizeBytes`                                                                 | *number*                                                                       | :heavy_check_mark:                                                             | The drive snapshot size in bytes.                                              | 1099511627776                                                                  |
| `name`                                                                         | *string*                                                                       | :heavy_check_mark:                                                             | The unique drive snapshot name within the drive.                               | backup                                                                         |
| `projectId`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | The project that owns the drive.                                               | prj_abc123                                                                     |
| `region`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | The region where the drive snapshot is stored.                                 | iad1                                                                           |
| `sizeBytes`                                                                    | *number*                                                                       | :heavy_check_mark:                                                             | The measured snapshot size in bytes.                                           |                                                                                |