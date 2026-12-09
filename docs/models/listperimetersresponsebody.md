# ListPerimetersResponseBody

## Example Usage

```typescript
import { ListPerimetersResponseBody } from "@vercel/sdk/models/listperimetersop.js";

let value: ListPerimetersResponseBody = {
  pagination: {
    count: 7012.42,
    next: "<value>",
  },
  perimeters: [],
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `pagination`                                                             | [models.ListPerimetersPagination](../models/listperimeterspagination.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `perimeters`                                                             | [models.Perimeters](../models/perimeters.md)[]                           | :heavy_check_mark:                                                       | N/A                                                                      |