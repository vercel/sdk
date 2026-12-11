# UserEventPayload423Previous

The deleted configuration's assignments — the audit record's before-side.

## Example Usage

```typescript
import { UserEventPayload423Previous } from "@vercel/sdk/models/fourhundredandthirteen.js";

let value: UserEventPayload423Previous = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [
    "BILLING",
  ],
  teams: {},
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                | [models.UserEventPayloadOrganizationPermissions](../models/usereventpayloadorganizationpermissions.md)[] | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `teamRoles`                                                                                              | [models.UserEventPayloadTeamRoles](../models/usereventpayloadteamroles.md)[]                             | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `teams`                                                                                                  | Record<string, [models.UserEventPayloadTeams](../models/usereventpayloadteams.md)>                       | :heavy_check_mark:                                                                                       | N/A                                                                                                      |