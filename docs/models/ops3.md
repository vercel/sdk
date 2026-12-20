# Ops3

Renames a path as rename(2) does, and creates the missing parents of `to`.

## Example Usage

```typescript
import { Ops3 } from "@vercel/sdk/models/batchdrivefsop.js";

let value: Ops3 = {
  op: "rename",
  from: "/data/report.csv",
  to: "/data/report.csv",
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               | Example                                   |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `op`                                      | *"rename"*                                | :heavy_check_mark:                        | Renames a path.                           |                                           |
| `from`                                    | *string*                                  | :heavy_check_mark:                        | Absolute path from the root of the drive. | /data/report.csv                          |
| `to`                                      | *string*                                  | :heavy_check_mark:                        | Absolute path from the root of the drive. | /data/report.csv                          |