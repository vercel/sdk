# Routes2

Traffic no rule matches uses `defaultRoute`. At most one rule is supported, and at most one of `defaultRoute` or a rule may target Secure Compute.

## Example Usage

```typescript
import { Routes2 } from "@vercel/sdk/models/perimeter.js";

let value: Routes2 = {
  match: {},
  route: {
    secureCompute: {
      networks: [],
    },
  },
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `match`                                         | [models.RoutesMatch](../models/routesmatch.md)  | :heavy_check_mark:                              | Matches traffic on any of its domains or CIDRs. |
| `route`                                         | *models.Route*                                  | :heavy_check_mark:                              | N/A                                             |