# CreateKmsIssuerRotationPolicy

## Example Usage

```typescript
import { CreateKmsIssuerRotationPolicy } from "@vercel/sdk/models/createkmsissuerop.js";

let value: CreateKmsIssuerRotationPolicy = {
  activationDelayHours: 7229.4,
  intervalHours: 4782.87,
  nextRotationAt: "<value>",
  revokePreviousAfterHours: 7181.95,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `nextRotationAt`           | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |