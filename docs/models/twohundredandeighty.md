# TwoHundredAndEighty

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEighty } from "@vercel/sdk/models/payloadenvironment.js";

let value: TwoHundredAndEighty = {
  blockedUntil: 9659.32,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `blockedUntil`                                                     | *number*                                                           | :heavy_check_mark:                                                 | When the pause would have ended on its own, in epoch milliseconds. |