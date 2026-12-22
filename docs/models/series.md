# Series

## Example Usage

```typescript
import { Series } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: Series = {
  timestamp: new Date("2025-03-03T12:41:13.654Z"),
  dimensions: {},
  values: {
    "key": 922.34,
    "key1": 3888.14,
    "key2": 1337.57,
  },
};
```

## Fields

| Field                                                                                                                                                                               | Type                                                                                                                                                                                | Required                                                                                                                                                                            | Description                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `timestamp`                                                                                                                                                                         | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                       | :heavy_check_mark:                                                                                                                                                                  | Start of the time bucket in UTC.                                                                                                                                                    |
| `dimensions`                                                                                                                                                                        | Record<string, *string*>                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | Dimension values keyed by the names used in `groupBy`, including the requested spelling of custom attributes. Values are strings or null.                                           |
| `values`                                                                                                                                                                            | Record<string, *number*>                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | Metric and formula results keyed by alias. A count or sum can be zero when no observations match that metric in a group. A null value means the result is unavailable or undefined. |
| `isRemainder`                                                                                                                                                                       | *boolean*                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                  | True for the row that combines groups outside the selection. Null dimensions alone do not identify this row.                                                                        |