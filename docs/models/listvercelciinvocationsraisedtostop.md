# ListVercelCiInvocationsRaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { ListVercelCiInvocationsRaisedToStop } from "@vercel/sdk/models/listvercelciinvocationsop.js";

let value: ListVercelCiInvocationsRaisedToStop = {
  raisedAt: 4539.33,
  raisedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `raisedAt`                                                               | *number*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `raisedBy`                                                               | *models.ListVercelCiInvocationsRaisedBy*                                 | :heavy_check_mark:                                                       | The team user who asked, or `{ "staff": true }` when Vercel staff asked. |