# ListVercelCiInvocationAttemptsRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { ListVercelCiInvocationAttemptsRaisedToStop } from "@vercel/sdk/models/listvercelciinvocationattemptsop.js";

let value: ListVercelCiInvocationAttemptsRaisedToStop = {
  raisedAt: 3820.66,
  raisedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `raisedAt`                                                                                           | *number*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `raisedBy`                                                                                           | [models.ListVercelCiInvocationAttemptsRaisedBy](../models/listvercelciinvocationattemptsraisedby.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |