# TwoHundredAndEightyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEightyOne } from "@vercel/sdk/models/enabled.js";

let value: TwoHundredAndEightyOne = {
  blockedUntil: 4667.2,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `blockedUntil`                                                     | *number*                                                           | :heavy_check_mark:                                                 | When the pause would have ended on its own, in epoch milliseconds. |