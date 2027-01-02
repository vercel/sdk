# TimeRange

Time window for all metrics. Bucket alignment expands the window to whole buckets, including for the summary. Duration and lookback normally allow up to 92 days (90 for custom metrics only), subject to product and plan limits. Without Observability Plus, function and middleware queries must start within the last 30 minutes.

## Example Usage

```typescript
import { TimeRange } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: TimeRange = {
  start: new Date("2025-07-05T03:03:57.481Z"),
  end: new Date("2027-05-14T15:27:10.201Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `start`                                                                                       | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Inclusive start, before `end`. RFC 3339 with at most millisecond precision.                   |
| `end`                                                                                         | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Exclusive end of the window. RFC 3339 with at most millisecond precision.                     |