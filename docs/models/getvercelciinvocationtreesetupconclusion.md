# GetVercelCiInvocationTreeSetupConclusion

The terminal setup result. Omitted while invocation setup is still running, and when the invocation was canceled before setup finished.

## Example Usage

```typescript
import { GetVercelCiInvocationTreeSetupConclusion } from "@vercel/sdk/models/getvercelciinvocationtreeop.js";

let value: GetVercelCiInvocationTreeSetupConclusion = {
  result: "skipped",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `result`                                                                               | [models.GetVercelCiInvocationTreeResult](../models/getvercelciinvocationtreeresult.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |