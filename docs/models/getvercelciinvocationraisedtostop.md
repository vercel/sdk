# GetVercelCiInvocationRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { GetVercelCiInvocationRaisedToStop } from "@vercel/sdk/models/getvercelciinvocationop.js";

let value: GetVercelCiInvocationRaisedToStop = {
  raisedAt: 3407.01,
  raisedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `raisedAt`                                                                         | *number*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `raisedBy`                                                                         | [models.GetVercelCiInvocationRaisedBy](../models/getvercelciinvocationraisedby.md) | :heavy_check_mark:                                                                 | N/A                                                                                |