# FiveHundredAndSeventyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyTwo } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: FiveHundredAndSeventyTwo = {
  amount: "984.23",
  currency: "Manat",
  expiresAt: "1753392265239",
  trialCreditsIssuedAt: 1412.72,
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `amount`               | *string*               | :heavy_check_mark:     | N/A                    |
| `currency`             | *string*               | :heavy_check_mark:     | N/A                    |
| `expiresAt`            | *string*               | :heavy_check_mark:     | N/A                    |
| `trialCreditsIssuedAt` | *number*               | :heavy_check_mark:     | N/A                    |