# ListPerimeterVersionsResponseBody

## Example Usage

```typescript
import { ListPerimeterVersionsResponseBody } from "@vercel/sdk/models/listperimeterversionsop.js";

let value: ListPerimeterVersionsResponseBody = {
  pagination: {
    count: 690.95,
    next: "<value>",
  },
  versions: [],
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `pagination`                                                                           | [models.ListPerimeterVersionsPagination](../models/listperimeterversionspagination.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `versions`                                                                             | [models.PerimeterVersion](../models/perimeterversion.md)[]                             | :heavy_check_mark:                                                                     | N/A                                                                                    |