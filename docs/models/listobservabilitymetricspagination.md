# ListObservabilityMetricsPagination

Pagination details for this page of results.

## Example Usage

```typescript
import { ListObservabilityMetricsPagination } from "@vercel/sdk/models/listobservabilitymetricsop.js";

let value: ListObservabilityMetricsPagination = {
  hasMore: false,
  nextCursor: null,
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `hasMore`                                                      | *boolean*                                                      | :heavy_check_mark:                                             | Whether more results are available.                            |
| `nextCursor`                                                   | *string*                                                       | :heavy_check_mark:                                             | Value of `cursor` for the next page, or null on the last page. |