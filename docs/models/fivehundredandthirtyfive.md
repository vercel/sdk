# FiveHundredAndThirtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyFive } from "@vercel/sdk/models/fivehundredandthirtyone.js";

let value: FiveHundredAndThirtyFive = {
  expiryNotificationLeadTime: 10.01,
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