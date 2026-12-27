# Duration1

Starts at subscription activation. Finite targets must share a supported billing cadence.

## Example Usage

```typescript
import { Duration1 } from "@vercel/sdk/models/buycreditsop.js";

let value: Duration1 = {
  count: 1493.39,
  type: "cycles",
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `count`                                                   | *number*                                                  | :heavy_check_mark:                                        | The number of billing cycles, including the initial cycle |
| `type`                                                    | *"cycles"*                                                | :heavy_check_mark:                                        | N/A                                                       |