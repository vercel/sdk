# UserEventPayload419Next

## Example Usage

```typescript
import { UserEventPayload419Next } from "@vercel/sdk/models/usereventpayloadnames.js";

let value: UserEventPayload419Next = {
  organizationPermissions: [],
  teamRoles: [
    "VIEWER",
  ],
  teams: {},
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload419OrganizationPermissions](../models/usereventpayload419organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload419TeamRoles](../models/usereventpayload419teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload419Teams](../models/usereventpayload419teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |