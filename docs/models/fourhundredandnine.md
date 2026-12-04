# FourHundredAndNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNine } from "@vercel/sdk/models/usereventpayloaddeliverymode.js";

let value: FourHundredAndNine = {
  expiryNotificationLeadTime: 1078.57,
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