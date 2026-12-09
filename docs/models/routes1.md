# Routes1

Traffic no rule matches uses `defaultRoute`. At most one rule is supported, and at most one of `defaultRoute` or a rule may target Secure Compute.

## Example Usage

```typescript
import { Routes1 } from "@vercel/sdk/models/perimeter.js";

let value: Routes1 = {
  match: {},
  useDefault: {
    "key": "<value>",
  },
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `match`                                                          | [models.PerimeterRoutesMatch](../models/perimeterroutesmatch.md) | :heavy_check_mark:                                               | Matches traffic on any of its domains or CIDRs.                  |
| `useDefault`                                                     | Record<string, *any*>                                            | :heavy_check_mark:                                               | N/A                                                              |