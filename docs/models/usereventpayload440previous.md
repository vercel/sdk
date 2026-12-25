# UserEventPayload440Previous

The deleted configuration's assignments — the audit record's before-side.

## Example Usage

```typescript
import { UserEventPayload440Previous } from "@vercel/sdk/models/usereventpayload439nextteamroles.js";

let value: UserEventPayload440Previous = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [
    "MEMBER",
  ],
  teams: {
    "key": {
      teamRoles: [],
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