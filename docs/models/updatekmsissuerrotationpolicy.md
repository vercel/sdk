# UpdateKmsIssuerRotationPolicy

## Example Usage

```typescript
import { UpdateKmsIssuerRotationPolicy } from "@vercel/sdk/models/updatekmsissuerop.js";

let value: UpdateKmsIssuerRotationPolicy = {
  activationDelayHours: 8341.26,
  intervalHours: 7847.09,
  nextRotationAt: "<value>",
  revokePreviousAfterHours: 1438.73,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `nextRotationAt`           | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |