# Meta

## Example Usage

```typescript
import { Meta } from "@vercel/sdk/models/observabilityapierrorresponse.js";

let value: Meta = {
  outputs: {
    "key": {
      kind: "formula",
      dependsOn: [],
    },
  },
  sources: [],
  statistics: {
    elapsedMs: 3731.63,
  },
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `outputs`                                    | Record<string, *models.Outputs*>             | :heavy_check_mark:                           | N/A                                          |
| `sources`                                    | [models.Sources](../models/sources.md)[]     | :heavy_check_mark:                           | N/A                                          |
| `statistics`                                 | [models.Statistics](../models/statistics.md) | :heavy_check_mark:                           | N/A                                          |
| `timeout`                                    | [models.Timeout](../models/timeout.md)       | :heavy_minus_sign:                           | N/A                                          |