# FlushDriveFsResponseBody

The drive is flushed.

## Example Usage

```typescript
import { FlushDriveFsResponseBody } from "@vercel/sdk/models/flushdrivefsop.js";

let value: FlushDriveFsResponseBody = {
  revision: "<value>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `revision`                                                             | *string*                                                               | :heavy_check_mark:                                                     | The revision of the drive after the flush, or `null` when it has none. |