# RotationPolicy

## Example Usage

```typescript
import { RotationPolicy } from "@vercel/sdk/models/usereventpayload483previous.js";

let value: RotationPolicy = {
  activationDelayHours: 7210.08,
  intervalHours: 3924.27,
  revokePreviousAfterHours: 6263.51,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |
| `startAt`                  | *string*                   | :heavy_minus_sign:         | N/A                        |