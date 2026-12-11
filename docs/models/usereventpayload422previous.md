# UserEventPayload422Previous

The overwritten assignments; `null` when the upsert created the group.

## Example Usage

```typescript
import { UserEventPayload422Previous } from "@vercel/sdk/models/fourhundredandthirteen.js";

let value: UserEventPayload422Previous = {
  organizationPermissions: [],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "CONTRIBUTOR",
      ],
    },
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                          | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[]             | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teamRoles`                                                                                        | [models.UserEventPayload422PreviousTeamRoles](../models/usereventpayload422previousteamroles.md)[] | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `teams`                                                                                            | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                                   | :heavy_check_mark:                                                                                 | N/A                                                                                                |