# GetVercelCiInvocationTreeCancellation

Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.

## Example Usage

```typescript
import { GetVercelCiInvocationTreeCancellation } from "@vercel/sdk/models/getvercelciinvocationtreeop.js";

let value: GetVercelCiInvocationTreeCancellation = {
  mode: "stop",
  requestedAt: 6875.47,
  requestedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `mode`                                                                                                                      | [models.GetVercelCiInvocationTreeMode](../models/getvercelciinvocationtreemode.md)                                          | :heavy_check_mark:                                                                                                          | "cancel" starts no new work and lets work that is already running finish. "stop" also interrupts the work that is running.  |
| `requestedAt`                                                                                                               | *number*                                                                                                                    | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `requestedBy`                                                                                                               | [models.GetVercelCiInvocationTreeRequestedBy](../models/getvercelciinvocationtreerequestedby.md)                            | :heavy_check_mark:                                                                                                          | N/A                                                                                                                         |
| `raisedToStop`                                                                                                              | [models.GetVercelCiInvocationTreeRaisedToStop](../models/getvercelciinvocationtreeraisedtostop.md)                          | :heavy_minus_sign:                                                                                                          | Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel. |