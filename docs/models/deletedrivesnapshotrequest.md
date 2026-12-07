# DeleteDriveSnapshotRequest

## Example Usage

```typescript
import { DeleteDriveSnapshotRequest } from "@vercel/sdk/models/deletedrivesnapshotop.js";

let value: DeleteDriveSnapshotRequest = {
  driveNameOrId: "workspace",
  projectId: "prj_abc123",
  snapshotNameOrId: "backup",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      | Example                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `driveNameOrId`                                                                                                  | *string*                                                                                                         | :heavy_check_mark:                                                                                               | The source drive name or ID.                                                                                     | workspace                                                                                                        |
| `projectId`                                                                                                      | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                                       |
| `snapshotNameOrId`                                                                                               | *string*                                                                                                         | :heavy_check_mark:                                                                                               | The snapshot name or ID within the drive.                                                                        | backup                                                                                                           |
| `teamId`                                                                                                         | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team identifier to perform the request on behalf of.                                                         | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                    |
| `slug`                                                                                                           | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team slug to perform the request on behalf of.                                                               | my-team-url-slug                                                                                                 |