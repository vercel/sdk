# TwoHundredAndSeventyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndSeventyEight } from "@vercel/sdk/models/usereventpayload227actortype.js";

let value: TwoHundredAndSeventyEight = {
  blockedUntil: 6687.87,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `blockedUntil`                                                     | *number*                                                           | :heavy_check_mark:                                                 | When the pause would have ended on its own, in epoch milliseconds. |