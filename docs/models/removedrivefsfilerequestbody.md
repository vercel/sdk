# RemoveDriveFsFileRequestBody

## Example Usage

```typescript
import { RemoveDriveFsFileRequestBody } from "@vercel/sdk/models/removedrivefsfileop.js";

let value: RemoveDriveFsFileRequestBody = {
  path: "/data/report.csv",
  ifRevision: "flush_abc123",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `path`                                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | Absolute path to remove from the root of the drive.                                            | /data/report.csv                                                                               |
| `recursive`                                                                                    | *boolean*                                                                                      | :heavy_minus_sign:                                                                             | Whether to remove a directory with its contents.                                               |                                                                                                |
| `ifRevision`                                                                                   | *string*                                                                                       | :heavy_minus_sign:                                                                             | Removes the path only if the drive is at this revision and has no writes that are not flushed. | flush_abc123                                                                                   |