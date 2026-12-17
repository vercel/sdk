# GetOrder14

## Example Usage

```typescript
import { GetOrder14 } from "@vercel/sdk/models/getorderop.js";

let value: GetOrder14 = {
  code: "price-mismatch",
  details: {
    expectedPrice: 8639.69,
  },
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `code`                                                   | *"price-mismatch"*                                       | :heavy_check_mark:                                       | N/A                                                      |
| `details`                                                | [models.GetOrder1Details](../models/getorder1details.md) | :heavy_check_mark:                                       | N/A                                                      |