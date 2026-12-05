# UserEventPayload482Next

## Example Usage

```typescript
import { UserEventPayload482Next } from "@vercel/sdk/models/fourhundredandseventyfour.js";

let value: UserEventPayload482Next = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "MEMBER",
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