# ListVercelCiInvocationAttemptsRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { ListVercelCiInvocationAttemptsRaisedToStop } from "@vercel/sdk/models/listvercelciinvocationattemptsop.js";

let value: ListVercelCiInvocationAttemptsRaisedToStop = {
  raisedAt: 3820.66,
  raisedBy: {
    staff: true,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `raisedAt`                                                               | *number*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `raisedBy`                                                               | *models.ListVercelCiInvocationAttemptsRaisedBy*                          | :heavy_check_mark:                                                       | The team user who asked, or `{ "staff": true }` when Vercel staff asked. |