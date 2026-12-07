# SetupConclusion

The terminal setup result. Omitted while invocation setup is still running, and when the invocation was canceled before setup finished.

## Example Usage

```typescript
import { SetupConclusion } from "@vercel/sdk/models/listvercelciinvocationsop.js";

let value: SetupConclusion = {
  result: "succeeded",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `result`                                                                           | [models.ListVercelCiInvocationsResult](../models/listvercelciinvocationsresult.md) | :heavy_check_mark:                                                                 | N/A                                                                                |