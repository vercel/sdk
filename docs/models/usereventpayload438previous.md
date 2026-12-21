# UserEventPayload438Previous

The overwritten assignments; `null` when the upsert created the group.

## Example Usage

```typescript
import { UserEventPayload438Previous } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: UserEventPayload438Previous = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "BILLING",
      ],
    },
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                          | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[]             | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teamRoles`                                                                                        | [models.UserEventPayload438PreviousTeamRoles](../models/usereventpayload438previousteamroles.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teams`                                                                                            | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |