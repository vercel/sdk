# UserEventPayload432Previous

The deleted configuration's assignments — the audit record's before-side.

## Example Usage

```typescript
import { UserEventPayload432Previous } from "@vercel/sdk/models/usereventpayload423prev.js";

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

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                | [models.UserEventPayloadOrganizationPermissions](../models/usereventpayloadorganizationpermissions.md)[] | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `teamRoles`                                                                                              | [models.UserEventPayloadTeamRoles](../models/usereventpayloadteamroles.md)[]                             | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `teams`                                                                                                  | Record<string, [models.UserEventPayloadTeams](../models/usereventpayloadteams.md)>                       | :heavy_check_mark:                                                                                       | N/A                                                                                                      |