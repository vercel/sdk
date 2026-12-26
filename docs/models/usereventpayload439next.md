# UserEventPayload439Next

## Example Usage

```typescript
import { UserEventPayload439Next } from "@vercel/sdk/models/usereventpayload392action.js";

let value: UserEventPayload439Next = {
  organizationPermissions: [
    "OrgAdmin",
  ],
  teamRoles: [
    "CONTRIBUTOR",
  ],
  teams: {},
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload439OrganizationPermissions](../models/usereventpayload439organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload439TeamRoles](../models/usereventpayload439teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload439Teams](../models/usereventpayload439teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |