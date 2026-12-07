# FourHundredAndFourteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFourteen } from "@vercel/sdk/models/threehundredandninetyeight.js";

let value: FourHundredAndFourteen = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [
      "OrgAdmin",
    ],
    teamRoles: [
      "VIEWER_FOR_PLUS",
    ],
    teams: {
      "key": {
        teamRoles: [
          "CONTRIBUTOR",
        ],
      },
    },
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
| `next`                                                                 | [models.UserEventPayload414Next](../models/usereventpayload414next.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |