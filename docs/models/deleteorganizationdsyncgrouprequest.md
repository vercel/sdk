# DeleteOrganizationDsyncGroupRequest

## Example Usage

```typescript
import { DeleteOrganizationDsyncGroupRequest } from "@vercel/sdk/models/deleteorganizationdsyncgroupop.js";

let value: DeleteOrganizationDsyncGroupRequest = {
  organizationId: "<id>",
  groupId: "<id>",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `ifMatch`                                                                              | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |                                                                                        |
| `organizationId`                                                                       | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |
| `groupId`                                                                              | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |
| `overrideLockout`                                                                      | *boolean*                                                                              | :heavy_minus_sign:                                                                     | Delete even if it would leave the root team without an owner or an Organization Admin. |                                                                                        |
| `teamId`                                                                               | *string*                                                                               | :heavy_minus_sign:                                                                     | The Team identifier to perform the request on behalf of.                               | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                          |
| `slug`                                                                                 | *string*                                                                               | :heavy_minus_sign:                                                                     | The Team slug to perform the request on behalf of.                                     | my-team-url-slug                                                                       |