# RankBy

## Example Usage

```typescript
import { RankBy } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: RankBy = {
  metric: "<value>",
  direction: "asc",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `metric`                                                                                     | *string*                                                                                     | :heavy_check_mark:                                                                           | Metric alias whose full-window value determines rank. Formula aliases are not supported.     |
| `direction`                                                                                  | [models.QueryObservabilityMetricsDirection](../models/queryobservabilitymetricsdirection.md) | :heavy_check_mark:                                                                           | Descending selects the largest values first. Ascending selects the smallest.                 |