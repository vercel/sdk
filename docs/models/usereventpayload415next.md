# UserEventPayload415Next

## Example Usage

```typescript
import { UserEventPayload415Next } from "@vercel/sdk/models/threehundredandninetynine.js";

let value: UserEventPayload415Next = {
  organizationPermissions: [],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "OWNER",
      ],
    },
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                              | [models.PayloadOrganizationPermissions](../models/payloadorganizationpermissions.md)[] | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `teamRoles`                                                                            | [models.UserEventPayloadTeamRoles](../models/usereventpayloadteamroles.md)[]           | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `teams`                                                                                | Record<string, [models.PayloadTeams](../models/payloadteams.md)>                       | :heavy_check_mark:                                                                     | N/A                                                                                    |