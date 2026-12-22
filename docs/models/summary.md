# Summary

## Example Usage

```typescript
import { Summary } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: Summary = {
  dimensions: {
    "key": "<value>",
    "key1": "<value>",
  },
  values: {
    "key": 9501.47,
  },
};
```

## Fields

| Field                                                                                                                                                                               | Type                                                                                                                                                                                | Required                                                                                                                                                                            | Description                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dimensions`                                                                                                                                                                        | Record<string, *string*>                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | Dimension values keyed by the names used in `groupBy`, including the requested spelling of custom attributes. Values are strings or null.                                           |
| `values`                                                                                                                                                                            | Record<string, *number*>                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | Metric and formula results keyed by alias. A count or sum can be zero when no observations match that metric in a group. A null value means the result is unavailable or undefined. |
| `isRemainder`                                                                                                                                                                       | *boolean*                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                  | True for the row that combines groups outside the selection. Null dimensions alone do not identify this row.                                                                        |