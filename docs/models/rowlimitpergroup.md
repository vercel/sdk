# RowLimitPerGroup

Limits sorted summary rows per group before `rowLimit`. Requires `orderBy`, one event and the same grouping across metrics.

## Example Usage

```typescript
import { RowLimitPerGroup } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: RowLimitPerGroup = {
  by: [
    "<value 1>",
  ],
  limit: 5207.22,
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `by`                                                                                                          | *string*[]                                                                                                    | :heavy_check_mark:                                                                                            | Dimensions that define the groups to limit independently. Must include some but not all `groupBy` dimensions. |
| `limit`                                                                                                       | *number*                                                                                                      | :heavy_check_mark:                                                                                            | Maximum rows per group.                                                                                       |