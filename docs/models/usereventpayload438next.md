# UserEventPayload438Next

## Example Usage

```typescript
import { UserEventPayload438Next } from "@vercel/sdk/models/payloadorganizationpermissions.js";

let value: UserEventPayload438Next = {
  organizationPermissions: [],
  teamRoles: [],
  teams: {
    "key": {
      teamRoles: [
        "SECURITY",
      ],
    },
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload438OrganizationPermissions](../models/usereventpayload438organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload438TeamRoles](../models/usereventpayload438teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload438Teams](../models/usereventpayload438teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |