# PutOrganizationDsyncGroupAssignments

The group's configuration. Empty assignments record an explicit decision to grant the group no access.

## Example Usage

```typescript
import { PutOrganizationDsyncGroupAssignments } from "@vercel/sdk/models/putorganizationdsyncgroupop.js";

let value: PutOrganizationDsyncGroupAssignments = {};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `organizationPermissions`                                                                                                  | [models.PutOrganizationDsyncGroupOrganizationPermissions](../models/putorganizationdsyncgrouporganizationpermissions.md)[] | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `teamRoles`                                                                                                                | [models.PutOrganizationDsyncGroupTeamRoles](../models/putorganizationdsyncgroupteamroles.md)[]                             | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `teams`                                                                                                                    | Record<string, [models.PutOrganizationDsyncGroupTeams](../models/putorganizationdsyncgroupteams.md)>                       | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |