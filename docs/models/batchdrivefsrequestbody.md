# BatchDriveFsRequestBody

## Example Usage

```typescript
import { BatchDriveFsRequestBody } from "@vercel/sdk/models/batchdrivefsop.js";

let value: BatchDriveFsRequestBody = {
  ops: [],
  ifRevision: "flush_abc123",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        | Example                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `ops`                                                                                                              | *models.Ops*[]                                                                                                     | :heavy_check_mark:                                                                                                 | The changes to run in order, up to 50.                                                                             |                                                                                                                    |
| `ifRevision`                                                                                                       | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | Runs the batch only if the drive is at this revision and has no writes that are not flushed when the batch starts. | flush_abc123                                                                                                       |
| `flush`                                                                                                            | *boolean*                                                                                                          | :heavy_minus_sign:                                                                                                 | Whether to flush the drive after the last op and return its revision.                                              |                                                                                                                    |