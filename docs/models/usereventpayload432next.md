# UserEventPayload432Next

## Example Usage

```typescript
import { UserEventPayload432Next } from "@vercel/sdk/models/fourhundredandtwentyseven.js";

let value: UserEventPayload432Next = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [],
    },
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload432OrganizationPermissions](../models/usereventpayload432organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload432TeamRoles](../models/usereventpayload432teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload432Teams](../models/usereventpayload432teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |