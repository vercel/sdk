# QueryObservabilityMetricsPagination

Pagination for summaries without `seriesSelection`. Sorting, per-group limits and percent normalization prevent cursor paging.

## Example Usage

```typescript
import { QueryObservabilityMetricsPagination } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsPagination = {
  hasMore: true,
  nextCursor: "<value>",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `hasMore`                                                                                                                    | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | Whether the row limit excluded additional groups from this page.                                                             |
| `nextCursor`                                                                                                                 | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | Opaque cursor for the next page. If `hasMore` is true and this value is null, the result is truncated and cannot be resumed. |