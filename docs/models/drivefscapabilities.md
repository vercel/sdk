# DriveFsCapabilities

What the filesystem API supports for a drive at a ref.

## Example Usage

```typescript
import { DriveFsCapabilities } from "@vercel/sdk/models/drivefscapabilities.js";

let value: DriveFsCapabilities = {
  maxFileSize: 7262.54,
  writable: false,
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `maxFileSize`                                        | *number*                                             | :heavy_check_mark:                                   | Largest file size, in bytes.                         |
| `writable`                                           | *boolean*                                            | :heavy_check_mark:                                   | Whether writes are allowed. Only `head` is writable. |