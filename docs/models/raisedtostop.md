# RaisedToStop

Present when the invocation was canceled first and stopped later. `requestedAt` and `requestedBy` then describe the cancel.

## Example Usage

```typescript
import { RaisedToStop } from "@vercel/sdk/models/cancelvercelciinvocationop.js";

let value: RaisedToStop = {
  raisedAt: 9221.33,
  raisedBy: {
    staff: true,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `raisedAt`                                                               | *number*                                                                 | :heavy_check_mark:                                                       | N/A                                                                      |
| `raisedBy`                                                               | *models.RaisedBy*                                                        | :heavy_check_mark:                                                       | The team user who asked, or `{ "staff": true }` when Vercel staff asked. |