# CancelVercelCiInvocationResponseBody

The cancel request is recorded. `cancellation.mode` is `stop` when the run was already stopping.

## Example Usage

```typescript
import { CancelVercelCiInvocationResponseBody } from "@vercel/sdk/models/cancelvercelciinvocationop.js";

let value: CancelVercelCiInvocationResponseBody = {
  invocationId: "<id>",
  attempt: 910.1,
  cancellation: {
    mode: "cancel",
    requestedAt: 7664.43,
    requestedBy: {
      staff: true,
    },
  },
};
```

## Fields

| Field                                                                                                                                                                             | Type                                                                                                                                                                              | Required                                                                                                                                                                          | Description                                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `invocationId`                                                                                                                                                                    | *string*                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                | N/A                                                                                                                                                                               |
| `attempt`                                                                                                                                                                         | *number*                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                | N/A                                                                                                                                                                               |
| `cancellation`                                                                                                                                                                    | [models.Cancellation](../models/cancellation.md)                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                | Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped. |