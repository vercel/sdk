# QueryObservabilityMetricsStatistics

Query duration and the number of rows and bytes read across all sources.

## Example Usage

```typescript
import { QueryObservabilityMetricsStatistics } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsStatistics = {
  elapsedMs: 4472.86,
  databaseElapsedMs: 844.25,
  rowsRead: 3945.17,
  bytesRead: 7840.92,
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `elapsedMs`         | *number*            | :heavy_check_mark:  | N/A                 |
| `databaseElapsedMs` | *number*            | :heavy_check_mark:  | N/A                 |
| `rowsRead`          | *number*            | :heavy_check_mark:  | N/A                 |
| `bytesRead`         | *number*            | :heavy_check_mark:  | N/A                 |