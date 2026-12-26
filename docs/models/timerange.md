# TimeRange

Time window for all metrics. Bucket alignment expands the window to whole buckets, including for the summary. Duration and lookback normally allow up to 92 days (90 for custom metrics only), subject to product and plan limits. Without Observability Plus, function and middleware queries must start within the last 30 minutes.

## Example Usage

```typescript
import { TimeRange } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: TimeRange = {
  start: new Date("2024-07-04T07:07:24.821Z"),
  end: new Date("2026-05-14T10:22:55.251Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `start`                                                                                       | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Inclusive start, before `end`. RFC 3339 with at most millisecond precision.                   |
| `end`                                                                                         | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Exclusive end of the window. RFC 3339 with at most millisecond precision.                     |