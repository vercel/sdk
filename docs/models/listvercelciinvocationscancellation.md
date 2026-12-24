# ListVercelCiInvocationsCancellation

Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.

## Example Usage

```typescript
import { ListVercelCiInvocationsCancellation } from "@vercel/sdk/models/listvercelciinvocationsop.js";

let value: ListVercelCiInvocationsCancellation = {
  mode: "stop",
  requestedAt: 4073.05,
  requestedBy: {
    staff: true,
  },
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `mode`                                                                                                                      | [models.ListVercelCiInvocationsMode](../models/listvercelciinvocationsmode.md)                                              | :heavy_check_mark:                                                                                                          | "cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.  |
| `requestedAt`                                                                                                               | *number*                                                                                                                    | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `requestedBy`                                                                                                               | *models.ListVercelCiInvocationsRequestedBy*                                                                                 | :heavy_check_mark:                                                                                                          | The team user who asked, or `{ "staff": true }` when Vercel staff asked.                                                    |
| `raisedToStop`                                                                                                              | [models.ListVercelCiInvocationsRaisedToStop](../models/listvercelciinvocationsraisedtostop.md)                              | :heavy_minus_sign:                                                                                                          | Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel. |