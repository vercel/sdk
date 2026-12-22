# EffectiveTimeRange

Time range used to calculate the results after alignment to bucket boundaries.

## Example Usage

```typescript
import { EffectiveTimeRange } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: EffectiveTimeRange = {
  start: new Date("2026-03-31T17:12:04.999Z"),
  end: new Date("2025-05-03T12:32:44.423Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `start`                                                                                       | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `end`                                                                                         | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | N/A                                                                                           |