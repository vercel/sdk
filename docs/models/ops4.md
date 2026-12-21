# Ops4

Creates a directory with `mode`, or `755`. With `parents`, missing parents are created and a directory already at the path is kept.

## Example Usage

```typescript
import { Ops4 } from "@vercel/sdk/models/batchdrivefsop.js";

let value: Ops4 = {
  op: "mkdir",
  path: "/data/report.csv",
  mode: "644",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        | Example                                            |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `op`                                               | *"mkdir"*                                          | :heavy_check_mark:                                 | Creates a directory.                               |                                                    |
| `path`                                             | *string*                                           | :heavy_check_mark:                                 | Absolute path from the root of the drive.          | /data/report.csv                                   |
| `parents`                                          | *boolean*                                          | :heavy_minus_sign:                                 | Whether to create missing parents.                 |                                                    |
| `mode`                                             | *string*                                           | :heavy_minus_sign:                                 | Permission bits in octal, such as `644` or `0755`. | 644                                                |