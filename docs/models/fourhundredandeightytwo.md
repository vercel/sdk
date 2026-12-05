# FourHundredAndEightyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEightyTwo } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: FourHundredAndEightyTwo = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [
      "OrgAdmin",
    ],
    teamRoles: [],
    teams: {},
  },
  organizationId: "<id>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `directoryGroupId`                                                     | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `directoryId`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `groupName`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `next`                                                                 | [models.UserEventPayload482Next](../models/usereventpayload482next.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |