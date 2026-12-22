# Metrics3

## Example Usage

```typescript
import { Metrics3 } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: Metrics3 = {
  metric: "<value>",
  aggregation: "singleton",
  dimensions: [
    "<value 1>",
  ],
  filter: "httpStatus >= 500 and httpStatus < 600",
};
```

## Fields

| Field                                                                                                                 | Type                                                                                                                  | Required                                                                                                              | Description                                                                                                           | Example                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `metric`                                                                                                              | *string*                                                                                                              | :heavy_check_mark:                                                                                                    | Catalog ID of the metric to aggregate.                                                                                |                                                                                                                       |
| `aggregation`                                                                                                         | *"singleton"*                                                                                                         | :heavy_check_mark:                                                                                                    | Counts distinct tuples (`unique`) or tuples seen exactly once (`singleton`, only on supported Web Analytics metrics). |                                                                                                                       |
| `dimensions`                                                                                                          | *string*[]                                                                                                            | :heavy_check_mark:                                                                                                    | Fields whose combined values identify a distinct tuple, independently of `groupBy`.                                   |                                                                                                                       |
| `filter`                                                                                                              | *string*                                                                                                              | :heavy_minus_sign:                                                                                                    | KQL expression that further filters events for this metric only.                                                      | httpStatus >= 500 and httpStatus < 600                                                                                |