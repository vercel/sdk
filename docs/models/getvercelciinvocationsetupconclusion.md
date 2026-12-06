# GetVercelCiInvocationSetupConclusion

The terminal setup result. Omitted while invocation setup is still running, and when the invocation was canceled before setup finished.

## Example Usage

```typescript
import { GetVercelCiInvocationSetupConclusion } from "@vercel/sdk/models/getvercelciinvocationop.js";

let value: GetVercelCiInvocationSetupConclusion = {
  result: "failed",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `result`                                                                       | [models.GetVercelCiInvocationResult](../models/getvercelciinvocationresult.md) | :heavy_check_mark:                                                             | N/A                                                                            |