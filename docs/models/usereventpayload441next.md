# UserEventPayload441Next

## Example Usage

```typescript
import { UserEventPayload441Next } from "@vercel/sdk/models/usereventpayload394action.js";

let value: UserEventPayload441Next = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "DEVELOPER",
      ],
    },
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload441OrganizationPermissions](../models/usereventpayload441organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload441TeamRoles](../models/usereventpayload441teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload441Teams](../models/usereventpayload441teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |