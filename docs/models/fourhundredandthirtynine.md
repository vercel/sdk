# FourHundredAndThirtyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThirtyNine } from "@vercel/sdk/models/usereventpayload392action.js";

let value: FourHundredAndThirtyNine = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [
      "OrgAdmin",
    ],
    teamRoles: [
      "OWNER",
    ],
    teams: {
      "key": {
        teamRoles: [],
      },
    },
  },
  organizationId: "<id>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `directoryGroupId`                                                             | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `directoryId`                                                                  | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `groupName`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload439Next](../models/usereventpayload439next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `organizationId`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload439Previous](../models/usereventpayload439previous.md) | :heavy_minus_sign:                                                             | The overwritten assignments; `null` when the upsert created the group.         |