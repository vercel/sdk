# UserEventPayload439Previous

The overwritten assignments; `null` when the upsert created the group.

## Example Usage

```typescript
import { UserEventPayload439Previous } from "@vercel/sdk/models/usereventpayload392action.js";

let value: UserEventPayload439Previous = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {},
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                          | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[]             | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teamRoles`                                                                                        | [models.UserEventPayload439PreviousTeamRoles](../models/usereventpayload439previousteamroles.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teams`                                                                                            | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |