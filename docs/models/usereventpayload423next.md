# UserEventPayload423Next

## Example Usage

```typescript
import { UserEventPayload423Next } from "@vercel/sdk/models/usereventpayload414provider.js";

let value: UserEventPayload423Next = {
  organizationPermissions: [],
  teamRoles: [],
  teams: {},
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                      | [models.UserEventPayload423OrganizationPermissions](../models/usereventpayload423organizationpermissions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teamRoles`                                                                                                    | [models.UserEventPayload423TeamRoles](../models/usereventpayload423teamroles.md)[]                             | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `teams`                                                                                                        | Record<string, [models.UserEventPayload423Teams](../models/usereventpayload423teams.md)>                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |