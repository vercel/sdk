# Suggestions

A connect-src normalization pattern suggestion. Inventory mode returns one best pattern per group (`count >= 2`) with host-scoped `alternatives`. Single-URL mode returns every selectable alternative for `sampleUrl`.

## Example Usage

```typescript
import { Suggestions } from "@vercel/sdk/models/listsuggestedconnectsrcpatternsop.js";

let value: Suggestions = {
  apex: "<value>",
  count: 8950.55,
  host: "altruistic-reward.info",
  lossy: false,
  pathSegmentsWildcarded: 4664.81,
  pattern: "<value>",
  pinnedPath: "<value>",
  sampleUrl: "https://decent-safe.net",
  subLabelsWildcarded: 7042.73,
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `alternatives`                                     | [models.Alternatives](../models/alternatives.md)[] | :heavy_minus_sign:                                 | N/A                                                |
| `apex`                                             | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `count`                                            | *number*                                           | :heavy_check_mark:                                 | N/A                                                |
| `host`                                             | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `lossy`                                            | *boolean*                                          | :heavy_check_mark:                                 | N/A                                                |
| `pathSegmentsWildcarded`                           | *number*                                           | :heavy_check_mark:                                 | N/A                                                |
| `pattern`                                          | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `pinnedPath`                                       | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `sampleUrl`                                        | *string*                                           | :heavy_check_mark:                                 | N/A                                                |
| `subLabelsWildcarded`                              | *number*                                           | :heavy_check_mark:                                 | N/A                                                |