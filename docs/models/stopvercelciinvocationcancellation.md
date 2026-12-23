# StopVercelCiInvocationCancellation

Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.

## Example Usage

```typescript
import { StopVercelCiInvocationCancellation } from "@vercel/sdk/models/stopvercelciinvocationop.js";

let value: StopVercelCiInvocationCancellation = {
  mode: "cancel",
  requestedAt: 3678.81,
  requestedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `mode`                                                                                                                      | [models.StopVercelCiInvocationMode](../models/stopvercelciinvocationmode.md)                                                | :heavy_check_mark:                                                                                                          | "cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.  |
| `requestedAt`                                                                                                               | *number*                                                                                                                    | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `requestedBy`                                                                                                               | *models.StopVercelCiInvocationRequestedBy*                                                                                  | :heavy_check_mark:                                                                                                          | The team user who asked, or `{ "staff": true }` when Vercel staff asked.                                                    |
| `raisedToStop`                                                                                                              | [models.StopVercelCiInvocationRaisedToStop](../models/stopvercelciinvocationraisedtostop.md)                                | :heavy_minus_sign:                                                                                                          | Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel. |