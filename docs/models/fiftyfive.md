# FiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiftyFive } from "@vercel/sdk/models/deployment.js";

let value: FiftyFive = {
  bitbucketAccountId: "<id>",
  bitbucketLogin: "<value>",
};
```

## Fields

| Field                | Type                 | Required             | Description          |
| -------------------- | -------------------- | -------------------- | -------------------- |
| `bitbucketAccountId` | *string*             | :heavy_check_mark:   | N/A                  |
| `bitbucketLogin`     | *string*             | :heavy_check_mark:   | N/A                  |