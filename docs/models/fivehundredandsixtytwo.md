# FiveHundredAndSixtyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyTwo } from "@vercel/sdk/models/fivehundredandthirtysix.js";

let value: FiveHundredAndSixtyTwo = {
  amount: "10.73",
  currency: "Bulgarian Lev",
  expiresAt: "1760197542161",
  trialCreditsIssuedAt: 9040.02,
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `amount`               | *string*               | :heavy_check_mark:     | N/A                    |
| `currency`             | *string*               | :heavy_check_mark:     | N/A                    |
| `expiresAt`            | *string*               | :heavy_check_mark:     | N/A                    |
| `trialCreditsIssuedAt` | *number*               | :heavy_check_mark:     | N/A                    |