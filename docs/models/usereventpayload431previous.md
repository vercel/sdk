# UserEventPayload431Previous

The overwritten assignments; `null` when the upsert created the group.

## Example Usage

```typescript
import { UserEventPayload431Previous } from "@vercel/sdk/models/usereventpayload423prev.js";

let value: UserEventPayload431Previous = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "SECURITY",
      ],
    },
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                          | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[]             | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teamRoles`                                                                                        | [models.UserEventPayload431PreviousTeamRoles](../models/usereventpayload431previousteamroles.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teams`                                                                                            | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |