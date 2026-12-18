# UserEventPayload432Previous

The overwritten assignments; `null` when the upsert created the group.

## Example Usage

```typescript
import { UserEventPayload432Previous } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: UserEventPayload432Previous = {
  organizationPermissions: [],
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
| `teamRoles`                                                                                        | [models.UserEventPayload432PreviousTeamRoles](../models/usereventpayload432previousteamroles.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teams`                                                                                            | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |