# ClearPageIntegrityInventoryResponseBody

## Example Usage

```typescript
import { ClearPageIntegrityInventoryResponseBody } from "@vercel/sdk/models/clearpageintegrityinventoryop.js";

let value: ClearPageIntegrityInventoryResponseBody = {
  cleared: {
    connectSrcNormalizationRules: false,
  },
  deleted: {
    connectSrc: 963.28,
    connectSrcOrigin: 4672.93,
    connectSrcUserNormalizationRules: 2714.98,
    header: 3373.05,
    script: 7014.92,
  },
  deletedCount: 7146.87,
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `cleared`                              | [models.Cleared](../models/cleared.md) | :heavy_check_mark:                     | N/A                                    |
| `deleted`                              | [models.Deleted](../models/deleted.md) | :heavy_check_mark:                     | N/A                                    |
| `deletedCount`                         | *number*                               | :heavy_check_mark:                     | N/A                                    |