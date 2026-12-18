# FiveHundredAndThirteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirteen } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndThirteen = {
  periods: [
    {
      endDate: "<value>",
      percent: "<value>",
      periodNumber: 4098.45,
      startDate: "<value>",
    },
  ],
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `periods`                                | [models.Periods](../models/periods.md)[] | :heavy_check_mark:                       | N/A                                      |