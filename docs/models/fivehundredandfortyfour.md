# FiveHundredAndFortyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyFour } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFortyFour = {
  protectedProjectCount: 734.23,
  protectionEnabled: false,
  vulnerabilities: [
    "<value 1>",
  ],
};
```

## Fields

| Field                   | Type                    | Required                | Description             |
| ----------------------- | ----------------------- | ----------------------- | ----------------------- |
| `protectedProjectCount` | *number*                | :heavy_check_mark:      | N/A                     |
| `protectionEnabled`     | *boolean*               | :heavy_check_mark:      | N/A                     |
| `vulnerabilities`       | *string*[]              | :heavy_check_mark:      | N/A                     |