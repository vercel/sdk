# CalendarBucket

Groups observations into calendar intervals in a specified time zone. Incompatible with `bucketSeconds` and `per: "second"`.

## Example Usage

```typescript
import { CalendarBucket } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: CalendarBucket = {
  unit: "week",
  count: 3890.82,
  timezone: "America/New_York",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `unit`                                                                                 | [models.Unit](../models/unit.md)                                                       | :heavy_check_mark:                                                                     | Calendar unit that defines the bucket boundaries.                                      |                                                                                        |
| `count`                                                                                | *number*                                                                               | :heavy_check_mark:                                                                     | Number of calendar units per bucket. Maximum: 366 days, 52 weeks, 12 months or 1 year. |                                                                                        |
| `timezone`                                                                             | *string*                                                                               | :heavy_check_mark:                                                                     | IANA time zone that determines local bucket boundaries.                                | America/New_York                                                                       |