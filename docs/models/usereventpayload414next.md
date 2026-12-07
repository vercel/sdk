# UserEventPayload414Next

## Example Usage

```typescript
import { UserEventPayload414Next } from "@vercel/sdk/models/threehundredandninetyeight.js";

let value: UserEventPayload414Next = {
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

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                              | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[] | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `teamRoles`                                                                            | [models.UserEventPayloadTeamRoles](../models/usereventpayloadteamroles.md)[]           | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `teams`                                                                                | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                       | :heavy_check_mark:                                                                     | N/A                                                                                    |