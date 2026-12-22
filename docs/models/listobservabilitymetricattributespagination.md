# ListObservabilityMetricAttributesPagination

Pagination details for this page of results.

## Example Usage

```typescript
import { ListObservabilityMetricAttributesPagination } from "@vercel/sdk/models/listobservabilitymetricattributesop.js";

let value: ListObservabilityMetricAttributesPagination = {
  hasMore: true,
  nextCursor: "<value>",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `hasMore`                                                      | *boolean*                                                      | :heavy_check_mark:                                             | Whether more results are available.                            |
| `nextCursor`                                                   | *string*                                                       | :heavy_check_mark:                                             | Value of `cursor` for the next page, or null on the last page. |