# RevokeKmsSigningKeyRotationPolicy

## Example Usage

```typescript
import { RevokeKmsSigningKeyRotationPolicy } from "@vercel/sdk/models/revokekmssigningkeyop.js";

let value: RevokeKmsSigningKeyRotationPolicy = {
  activationDelayHours: 9055.37,
  intervalHours: 5521.64,
  nextRotationAt: "<value>",
  revokePreviousAfterHours: 9698.18,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `nextRotationAt`           | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |