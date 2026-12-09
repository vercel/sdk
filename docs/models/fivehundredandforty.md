# FiveHundredAndForty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndForty } from "@vercel/sdk/models/fivehundredandthirtysix.js";

let value: FiveHundredAndForty = {
  expiryNotificationLeadTime: 2885.26,
  projectId: "<id>",
  projectName: "<value>",
  sandboxName: "<value>",
};
```

## Fields

| Field                        | Type                         | Required                     | Description                  |
| ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| `expiryNotificationLeadTime` | *number*                     | :heavy_check_mark:           | N/A                          |
| `projectId`                  | *string*                     | :heavy_check_mark:           | N/A                          |
| `projectName`                | *string*                     | :heavy_check_mark:           | N/A                          |
| `sandboxName`                | *string*                     | :heavy_check_mark:           | N/A                          |