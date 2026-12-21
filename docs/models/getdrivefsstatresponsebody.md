# GetDriveFsStatResponseBody

The metadata of the path.

## Example Usage

```typescript
import { GetDriveFsStatResponseBody } from "@vercel/sdk/models/getdrivefsstatop.js";

let value: GetDriveFsStatResponseBody = {
  stat: {
    mode: 420,
    mtime: 6815.96,
    path: "/data/report.csv",
    size: 9311.38,
    type: "file",
  },
};
```

## Fields

| Field                                                                             | Type                                                                              | Required                                                                          | Description                                                                       |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `stat`                                                                            | [models.DriveFsStat](../models/drivefsstat.md)                                    | :heavy_check_mark:                                                                | Metadata for one entry on a drive. A symlink is described itself, not its target. |