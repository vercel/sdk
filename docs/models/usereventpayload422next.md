# UserEventPayload422Next

## Example Usage

```typescript
import { UserEventPayload422Next } from "@vercel/sdk/models/fourhundredandthirteen.js";

let value: UserEventPayload422Next = {
  organizationPermissions: [],
  teamRoles: [],
  teams: {},
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload422OrganizationPermissions](../models/usereventpayload422organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload422TeamRoles](../models/usereventpayload422teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload422Teams](../models/usereventpayload422teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |