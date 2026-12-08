# FourHundredAndFifteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndFifteen } from "@vercel/sdk/models/threehundredandninetynine.js";

let value: FourHundredAndFifteen = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [],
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
| `next`                                                                 | [models.UserEventPayload415Next](../models/usereventpayload415next.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |