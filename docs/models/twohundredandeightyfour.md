# TwoHundredAndEightyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEightyFour } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: TwoHundredAndEightyFour = {
  blockedUntil: 8846.95,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `blockedUntil`                                                     | *number*                                                           | :heavy_check_mark:                                                 | When the pause would have ended on its own, in epoch milliseconds. |