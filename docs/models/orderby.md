# OrderBy

## Example Usage

```typescript
import { OrderBy } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: OrderBy = {
  metric: "<value>",
  direction: "asc",
};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `metric`                                                                                                    | *string*                                                                                                    | :heavy_check_mark:                                                                                          | Alias whose values determine the sort order. Formula aliases are supported only without `rowLimitPerGroup`. |
| `direction`                                                                                                 | [models.Direction](../models/direction.md)                                                                  | :heavy_check_mark:                                                                                          | Ascending or descending order of the summary values.                                                        |