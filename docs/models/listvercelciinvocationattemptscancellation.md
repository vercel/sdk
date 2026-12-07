# ListVercelCiInvocationAttemptsCancellation

Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.

## Example Usage

```typescript
import { ListVercelCiInvocationAttemptsCancellation } from "@vercel/sdk/models/listvercelciinvocationattemptsop.js";

let value: ListVercelCiInvocationAttemptsCancellation = {
  mode: "cancel",
  requestedAt: 8787.38,
  requestedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `mode`                                                                                                                      | [models.ListVercelCiInvocationAttemptsMode](../models/listvercelciinvocationattemptsmode.md)                                | :heavy_check_mark:                                                                                                          | "cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.  |
| `requestedAt`                                                                                                               | *number*                                                                                                                    | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `requestedBy`                                                                                                               | [models.ListVercelCiInvocationAttemptsRequestedBy](../models/listvercelciinvocationattemptsrequestedby.md)                  | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `raisedToStop`                                                                                                              | [models.ListVercelCiInvocationAttemptsRaisedToStop](../models/listvercelciinvocationattemptsraisedtostop.md)                | :heavy_minus_sign:                                                                                                          | Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel. |