# EffectiveTimeRange

Time range used to calculate the results after alignment to bucket boundaries.

## Example Usage

```typescript
import { EffectiveTimeRange } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: EffectiveTimeRange = {
  start: new Date("2027-03-31T23:13:46.162Z"),
  end: new Date("2026-05-04T01:50:53.142Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `start`                                                                                       | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `end`                                                                                         | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |