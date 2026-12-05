# ForkDriveSnapshotV1Request

## Example Usage

```typescript
import { ForkDriveSnapshotV1Request } from "@vercel/sdk/models/forkdrivesnapshotv1op.js";

let value: ForkDriveSnapshotV1Request = {
  name: "workspace",
  projectId: "prj_abc123",
  snapshotName: "backup",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      | Example                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Name of the source drive to fork.                                                                                | workspace                                                                                                        |
| `projectId`                                                                                                      | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                                       |
| `snapshotName`                                                                                                   | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Snapshot name, unique within the drive.                                                                          | backup                                                                                                           |
| `teamId`                                                                                                         | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team identifier to perform the request on behalf of.                                                         | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                    |
| `slug`                                                                                                           | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The Team slug to perform the request on behalf of.                                                               | my-team-url-slug                                                                                                 |
| `requestBody`                                                                                                    | [models.ForkDriveSnapshotV1RequestBody](../models/forkdrivesnapshotv1requestbody.md)                             | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |                                                                                                                  |