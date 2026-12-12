# FiveHundredAndSeventyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyOne } from "@vercel/sdk/models/fivehundredandfifty.js";

let value: FiveHundredAndSeventyOne = {
  amount: "162.11",
  currency: "Nuevo Sol",
  expiresAt: "1754431105159",
  trialCreditsIssuedAt: 9378.22,
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `amount`               | *string*               | :heavy_check_mark:     | N/A                    |
| `currency`             | *string*               | :heavy_check_mark:     | N/A                    |
| `expiresAt`            | *string*               | :heavy_check_mark:     | N/A                    |
| `trialCreditsIssuedAt` | *number*               | :heavy_check_mark:     | N/A                    |