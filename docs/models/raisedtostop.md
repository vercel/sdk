# RaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { RaisedToStop } from "@vercel/sdk/models/listvercelciinvocationsop.js";

let value: RaisedToStop = {
  raisedAt: 9221.33,
  raisedBy: {
    userId: "<id>",
  },
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `raisedAt`                               | *number*                                 | :heavy_check_mark:                       | N/A                                      |
| `raisedBy`                               | [models.RaisedBy](../models/raisedby.md) | :heavy_check_mark:                       | N/A                                      |