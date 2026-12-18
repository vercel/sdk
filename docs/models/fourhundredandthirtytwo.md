# FourHundredAndThirtyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndThirtyTwo } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: FourHundredAndThirtyTwo = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [
      "OrgAdmin",
    ],
    teamRoles: [
      "MEMBER",
    ],
    teams: {},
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
| `next`                                                                         | [models.UserEventPayload432Next](../models/usereventpayload432next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `organizationId`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload432Previous](../models/usereventpayload432previous.md) | :heavy_minus_sign:                                                             | The overwritten assignments; `null` when the upsert created the group.         |