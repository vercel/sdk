# DeleteObservabilityMetricMetadataResponseBody

`deleted` is true if metadata was removed, false if already absent.

## Example Usage

```typescript
import { DeleteObservabilityMetricMetadataResponseBody } from "@vercel/sdk/models/deleteobservabilitymetricmetadataop.js";

let value: DeleteObservabilityMetricMetadataResponseBody = {
  deleted: false,
};
```

## Fields

| Field                                         | Type                                          | Required                                      | Description                                   |
| --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `deleted`                                     | *boolean*                                     | :heavy_check_mark:                            | Whether this request removed stored metadata. |