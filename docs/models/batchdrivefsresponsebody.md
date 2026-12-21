# BatchDriveFsResponseBody

Every op ran. With `flush`, the drive is also flushed.

## Example Usage

```typescript
import { BatchDriveFsResponseBody } from "@vercel/sdk/models/batchdrivefsop.js";

let value: BatchDriveFsResponseBody = {};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `revision`                                                                                    | *string*                                                                                      | :heavy_minus_sign:                                                                            | The revision of the drive after the flush, or `null` when it has none. Only set with `flush`. |