# FiftyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiftyFour } from "@vercel/sdk/models/usereventpayload18provider.js";

let value: FiftyFour = {
  bitbucketAccountId: "<id>",
  bitbucketLogin: "<value>",
};
```

## Fields

| Field                | Type                 | Required             | Description          |
| -------------------- | -------------------- | -------------------- | -------------------- |
| `bitbucketAccountId` | *string*             | :heavy_check_mark:   | N/A                  |
| `bitbucketLogin`     | *string*             | :heavy_check_mark:   | N/A                  |