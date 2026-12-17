# UserEventPayload431Next

## Example Usage

```typescript
import { UserEventPayload431Next } from "@vercel/sdk/models/usereventpayload423prev.js";

let value: UserEventPayload431Next = {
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
| `organizationPermissions`                                                                                      | [models.UserEventPayload431OrganizationPermissions](../models/usereventpayload431organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload431TeamRoles](../models/usereventpayload431teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload431Teams](../models/usereventpayload431teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |