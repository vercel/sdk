# FiveHundredAndFortyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyThree } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFortyThree = {
  protectedProjectCount: 5542.06,
  protectionEnabled: true,
  vulnerabilities: [],
};
```

## Fields

| Field                   | Type                    | Required                | Description             |
| ----------------------- | ----------------------- | ----------------------- | ----------------------- |
| `protectedProjectCount` | *number*                | :heavy_check_mark:      | N/A                     |
| `protectionEnabled`     | *boolean*               | :heavy_check_mark:      | N/A                     |
| `vulnerabilities`       | *string*[]              | :heavy_check_mark:      | N/A                     |