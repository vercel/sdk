# Ops2

Removes a file, symlink or directory, never what a symlink points to. A directory that is not empty needs `recursive`.

## Example Usage

```typescript
import { Ops2 } from "@vercel/sdk/models/batchdrivefsop.js";

let value: Ops2 = {
  op: "rm",
  path: "/data/report.csv",
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      | Example                                          |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `op`                                             | *"rm"*                                           | :heavy_check_mark:                               | Removes a path.                                  |                                                  |
| `path`                                           | *string*                                         | :heavy_check_mark:                               | Absolute path from the root of the drive.        | /data/report.csv                                 |
| `recursive`                                      | *boolean*                                        | :heavy_minus_sign:                               | Whether to remove a directory with its contents. |                                                  |