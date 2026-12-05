# ThreeHundredAndSixtyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyNine } from "@vercel/sdk/models/usereventpayload332next.js";

let value: ThreeHundredAndSixtyNine = {
  exportId: "<id>",
  format: "<value>",
  from: 9471.38,
  to: 8331.2,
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