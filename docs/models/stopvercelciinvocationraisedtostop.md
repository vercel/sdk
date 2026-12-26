# StopVercelCiInvocationRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { StopVercelCiInvocationRaisedToStop } from "@vercel/sdk/models/stopvercelciinvocationop.js";

let value: StopVercelCiInvocationRaisedToStop = {
  raisedAt: 9219.65,
  raisedBy: {
    staff: true,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `raisedAt`                                                               | *number*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `raisedBy`                                                               | *models.StopVercelCiInvocationRaisedBy*                                  | :heavy_check_mark:                                                       | The team user who asked, or `{ "staff": true }` when Vercel staff asked. |