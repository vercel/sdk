# QueryObservabilityMetricsSources

## Example Usage

```typescript
import { QueryObservabilityMetricsSources } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsSources = {
  event: "<value>",
  kind: "raw",
  statistics: {
    elapsedMs: 2360.53,
    databaseElapsedMs: 7842.38,
    rowsRead: 7233.85,
    bytesRead: 483.21,
  },
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `event`                                                                                                                  | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `kind`                                                                                                                   | [models.QueryObservabilityMetricsKind](../models/queryobservabilitymetricskind.md)                                       | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `sampled`                                                                                                                | *true*                                                                                                                   | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `statistics`                                                                                                             | [models.QueryObservabilityMetricsObservabilityStatistics](../models/queryobservabilitymetricsobservabilitystatistics.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |