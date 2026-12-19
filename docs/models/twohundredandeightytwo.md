# TwoHundredAndEightyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEightyTwo } from "@vercel/sdk/models/twohundredandfortyeight.js";

let value: TwoHundredAndEightyTwo = {
  blockedUntil: 6756.02,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `blockedUntil`                                                     | *number*                                                           | :heavy_check_mark:                                                 | When the pause would have ended on its own, in epoch milliseconds. |