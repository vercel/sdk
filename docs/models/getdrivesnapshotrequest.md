# GetDriveSnapshotRequest

## Example Usage

```typescript
import { GetDriveSnapshotRequest } from "@vercel/sdk/models/getdrivesnapshotop.js";

let value: GetDriveSnapshotRequest = {
  driveName: "workspace",
  projectId: "prj_abc123",
  snapshotName: "backup",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      | Example                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `driveName`                                                                                                      | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Name of the source drive.                                                                                        | workspace                                                                                                        |
| `projectId`                                                                                                      | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                                       |
| `snapshotName`                                                                                                   | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Snapshot name, unique within the drive.                                                                          | backup                                                                                                           |
| `teamId`                                                                                                         | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team identifier to perform the request on behalf of.                                                         | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                    |
| `slug`                                                                                                           | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team slug to perform the request on behalf of.                                                               | my-team-url-slug                                                                                                 |