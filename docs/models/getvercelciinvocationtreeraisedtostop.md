# GetVercelCiInvocationTreeRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { GetVercelCiInvocationTreeRaisedToStop } from "@vercel/sdk/models/getvercelciinvocationtreeop.js";

let value: GetVercelCiInvocationTreeRaisedToStop = {
  raisedAt: 3075.58,
  raisedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `raisedAt`                                                                                 | *number*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `raisedBy`                                                                                 | [models.GetVercelCiInvocationTreeRaisedBy](../models/getvercelciinvocationtreeraisedby.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |