# RenameDriveFsFileRequestBody

## Example Usage

```typescript
import { RenameDriveFsFileRequestBody } from "@vercel/sdk/models/renamedrivefsfileop.js";

let value: RenameDriveFsFileRequestBody = {
  from: "/data/draft.csv",
  to: "/data/report.csv",
  ifRevision: "flush_abc123",
};
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           | Example                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `from`                                                                                | *string*                                                                              | :heavy_check_mark:                                                                    | Absolute path to rename, from the root of the drive.                                  | /data/draft.csv                                                                       |
| `to`                                                                                  | *string*                                                                              | :heavy_check_mark:                                                                    | New absolute path, from the root of the drive.                                        | /data/report.csv                                                                      |
| `ifRevision`                                                                          | *string*                                                                              | :heavy_minus_sign:                                                                    | Renames only if the drive is at this revision and has no writes that are not flushed. | flush_abc123                                                                          |