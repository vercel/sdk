# StopVercelCiInvocationResponseBody

The stop request is recorded.

## Example Usage

```typescript
import { StopVercelCiInvocationResponseBody } from "@vercel/sdk/models/stopvercelciinvocationop.js";

let value: StopVercelCiInvocationResponseBody = {
  invocationId: "<id>",
  attempt: 2271.39,
  cancellation: {
    mode: "stop",
    requestedAt: 1393.66,
    requestedBy: {
      userId: "<id>",
    },
  },
};
```

## Fields

| Field                                                                                                                                                                             | Type                                                                                                                                                                              | Required                                                                                                                                                                          | Description                                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `invocationId`                                                                                                                                                                    | *string*                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                | N/A                                                                                                                                                                               |
| `attempt`                                                                                                                                                                         | *number*                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                | N/A                                                                                                                                                                               |
| `cancellation`                                                                                                                                                                    | [models.StopVercelCiInvocationCancellation](../models/stopvercelciinvocationcancellation.md)                                                                                      | :heavy_check_mark:                                                                                                                                                                | Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped. |