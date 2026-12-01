# FourHundredAndNinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNinetyTwo } from "@vercel/sdk/models/fourhundredandfortynine.js";

let value: FourHundredAndNinetyTwo = {
  exportId: "<id>",
  format: "<value>",
  from: 4832.16,
  to: 9229.55,
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `exportId`                             | *string*                               | :heavy_check_mark:                     | N/A                                    |
| `filters`                              | [models.Filters](../models/filters.md) | :heavy_minus_sign:                     | N/A                                    |
| `format`                               | *string*                               | :heavy_check_mark:                     | N/A                                    |
| `from`                                 | *number*                               | :heavy_check_mark:                     | N/A                                    |
| `to`                                   | *number*                               | :heavy_check_mark:                     | N/A                                    |