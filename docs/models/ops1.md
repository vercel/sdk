# Ops1

Writes a regular file, replacing a file or symlink at the path and creating missing parents. A new file gets `644` without `mode`, and a replaced file keeps its own.

## Example Usage

```typescript
import { Ops1 } from "@vercel/sdk/models/batchdrivefsop.js";

let value: Ops1 = {
  op: "write",
  path: "/data/report.csv",
  content: "aGVsbG8=",
  mode: "644",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `op`                                                          | *"write"*                                                     | :heavy_check_mark:                                            | Writes a file.                                                |                                                               |
| `path`                                                        | *string*                                                      | :heavy_check_mark:                                            | Absolute path from the root of the drive.                     | /data/report.csv                                              |
| `content`                                                     | *string*                                                      | :heavy_check_mark:                                            | The file content as base64, up to 3670016 bytes once decoded. | aGVsbG8=                                                      |
| `mode`                                                        | *string*                                                      | :heavy_minus_sign:                                            | Permission bits in octal, such as `644` or `0755`.            | 644                                                           |