# DriveFsStat

Metadata for one entry on a drive. A symlink is described itself, not its target.

## Example Usage

```typescript
import { DriveFsStat } from "@vercel/sdk/models/drivefsstat.js";

let value: DriveFsStat = {
  mode: 420,
  mtime: 9847.67,
  path: "/data/report.csv",
  size: 4773.93,
  type: "dir",
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            | Example                                                |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `linkTarget`                                           | *string*                                               | :heavy_minus_sign:                                     | Target of a symlink, as stored.                        |                                                        |
| `mode`                                                 | *number*                                               | :heavy_check_mark:                                     | Permission bits. 420 is octal 644.                     | 420                                                    |
| `mtime`                                                | *number*                                               | :heavy_check_mark:                                     | Last modification, in milliseconds since the epoch.    |                                                        |
| `path`                                                 | *string*                                               | :heavy_check_mark:                                     | Absolute from the root of the drive.                   | /data/report.csv                                       |
| `size`                                                 | *number*                                               | :heavy_check_mark:                                     | Size in bytes.                                         |                                                        |
| `type`                                                 | [models.DriveFsStatType](../models/drivefsstattype.md) | :heavy_check_mark:                                     | `other` is a device, socket or pipe.                   |                                                        |