# FourHundredAndForty

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndForty } from "@vercel/sdk/models/usereventpayload439nextteamroles.js";

let value: FourHundredAndForty = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  organizationId: "<id>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `directoryGroupId`                                                             | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `directoryId`                                                                  | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `organizationId`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload440Previous](../models/usereventpayload440previous.md) | :heavy_minus_sign:                                                             | The deleted configuration's assignments — the audit record's before-side.      |