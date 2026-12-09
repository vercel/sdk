# ListKmsIssuersRotationPolicy

## Example Usage

```typescript
import { ListKmsIssuersRotationPolicy } from "@vercel/sdk/models/listkmsissuersop.js";

let value: ListKmsIssuersRotationPolicy = {
  activationDelayHours: 841.31,
  intervalHours: 104.11,
  nextRotationAt: "<value>",
  revokePreviousAfterHours: 4657.69,
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `activationDelayHours`     | *number*                   | :heavy_check_mark:         | N/A                        |
| `intervalHours`            | *number*                   | :heavy_check_mark:         | N/A                        |
| `nextRotationAt`           | *string*                   | :heavy_check_mark:         | N/A                        |
| `revokePreviousAfterHours` | *number*                   | :heavy_check_mark:         | N/A                        |