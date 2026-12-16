# GetVercelCiInvocationRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { GetVercelCiInvocationRaisedToStop } from "@vercel/sdk/models/getvercelciinvocationop.js";

let value: GetVercelCiInvocationRaisedToStop = {
  raisedAt: 3407.01,
  raisedBy: {
    staff: true,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `raisedAt`                                                               | *number*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `raisedBy`                                                               | *models.GetVercelCiInvocationRaisedBy*                                   | :heavy_check_mark:                                                       | The team user who asked, or `{ "staff": true }` when Vercel staff asked. |