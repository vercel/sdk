# ListObservabilityMetricAttributesResponseBody

A page of attribute keys.

## Example Usage

```typescript
import { ListObservabilityMetricAttributesResponseBody } from "@vercel/sdk/models/listobservabilitymetricattributesop.js";

let value: ListObservabilityMetricAttributesResponseBody = {
  metric: "<value>",
  attributes: [
    "<value 1>",
    "<value 2>",
  ],
  pagination: {
    hasMore: false,
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `metric`                                                                                                       | *string*                                                                                                       | :heavy_check_mark:                                                                                             | Name of the custom metric.                                                                                     |
| `attributes`                                                                                                   | *string*[]                                                                                                     | :heavy_check_mark:                                                                                             | Attribute keys observed for the metric in the selected projects and activity window.                           |
| `pagination`                                                                                                   | [models.ListObservabilityMetricAttributesPagination](../models/listobservabilitymetricattributespagination.md) | :heavy_check_mark:                                                                                             | Pagination details for this page of results.                                                                   |