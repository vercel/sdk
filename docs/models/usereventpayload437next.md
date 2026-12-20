# UserEventPayload437Next

## Example Usage

```typescript
import { UserEventPayload437Next } from "@vercel/sdk/models/usereventpayload437previousteamsteamroles.js";

let value: UserEventPayload437Next = {
  organizationPermissions: [],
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

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload437OrganizationPermissions](../models/usereventpayload437organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload437TeamRoles](../models/usereventpayload437teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload437Teams](../models/usereventpayload437teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |