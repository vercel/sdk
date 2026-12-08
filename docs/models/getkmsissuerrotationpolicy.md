# GetKmsIssuerRotationPolicy

## Example Usage

```typescript
import { GetKmsIssuerRotationPolicy } from "@vercel/sdk/models/getkmsissuerop.js";

let value: GetKmsIssuerRotationPolicy = {
  activationDelayHours: 3455.05,
  intervalHours: 7439.4,
  nextRotationAt: "<value>",
  revokePreviousAfterHours: 3434.87,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `nextRotationAt`           | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |